import { Injectable, Logger } from '@nestjs/common';
import {
  StationModel,
  TrainModel,
  TrainSearchResultItem,
  LiveStatusQueryResult,
  StationArrivalBoardItem,
  StationDepartureBoardItem,
  PNRRecordModel,
  RunningDay,
  TrainRunningStatusEnum,
  ChartingStatus,
  BerthType,
} from '@railpulse/types';
import { IRailwayDataProvider } from '../railway-data.interface';
import { MOCK_STATIONS, MOCK_TRAINS, RawTrainDefinition } from './mock-dataset';

@Injectable()
export class MockRailwayDataProvider implements IRailwayDataProvider {
  readonly providerName = 'MockRailwayDataProvider';
  readonly isMock = true;
  private readonly logger = new Logger(MockRailwayDataProvider.name);

  private stationsMap = new Map<string, StationModel>();
  private trainsMap = new Map<string, RawTrainDefinition>();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Populate stations lookup
    for (const stn of MOCK_STATIONS) {
      const fullStation: StationModel = {
        ...stn,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.stationsMap.set(stn.code.toUpperCase(), fullStation);
    }

    // Populate trains lookup
    for (const train of MOCK_TRAINS) {
      this.trainsMap.set(train.trainNumber, train);
    }

    this.logger.log(`Initialized Mock Provider with ${this.stationsMap.size} stations and ${this.trainsMap.size} trains.`);
  }

  async getAllStations(): Promise<StationModel[]> {
    return Array.from(this.stationsMap.values());
  }

  async getStationByCode(stationCode: string): Promise<StationModel | null> {
    return this.stationsMap.get(stationCode.toUpperCase()) || null;
  }

  async searchStations(query: string): Promise<StationModel[]> {
    if (!query || query.trim().length === 0) {
      return Array.from(this.stationsMap.values()).slice(0, 15);
    }
    const q = query.toLowerCase().trim();
    return Array.from(this.stationsMap.values()).filter(
      (s) =>
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q),
    );
  }

  async getTrainByNumber(trainNumber: string): Promise<TrainModel | null> {
    const raw = this.trainsMap.get(trainNumber);
    if (!raw) return null;
    return this.mapRawToTrainModel(raw);
  }

  async getTrainRoute(trainNumber: string): Promise<TrainModel | null> {
    return this.getTrainByNumber(trainNumber);
  }

  async searchTrains(originCode: string, destCode: string, journeyDate: string): Promise<TrainSearchResultItem[]> {
    const orig = originCode.toUpperCase().trim();
    const dest = destCode.toUpperCase().trim();
    const results: TrainSearchResultItem[] = [];

    // Determine day of week from journeyDate (e.g., '2026-08-30' -> 'SUN')
    const dateObj = new Date(journeyDate);
    const daysMap: Record<number, RunningDay> = {
      0: RunningDay.SUN,
      1: RunningDay.MON,
      2: RunningDay.TUE,
      3: RunningDay.WED,
      4: RunningDay.THU,
      5: RunningDay.FRI,
      6: RunningDay.SAT,
    };
    const dayOfWeek = isNaN(dateObj.getTime()) ? RunningDay.MON : daysMap[dateObj.getDay()];

    for (const raw of this.trainsMap.values()) {
      const origStopIndex = raw.stops.findIndex((s) => s.stationCode.toUpperCase() === orig);
      const destStopIndex = raw.stops.findIndex((s) => s.stationCode.toUpperCase() === dest);

      // Origin must exist, Destination must exist, and Origin must appear before Destination in sequence
      if (origStopIndex !== -1 && destStopIndex !== -1 && origStopIndex < destStopIndex) {
        const origStop = raw.stops[origStopIndex];
        const destStop = raw.stops[destStopIndex];

        const durationMinutes = this.calculateDurationMinutes(
          origStop.scheduledDeparture,
          destStop.scheduledArrival,
          destStop.dayOffset - origStop.dayOffset,
        );

        const durationFormatted = this.formatMinutesToHoursMins(durationMinutes);
        const distanceKm = Math.max(0, destStop.distanceKm - origStop.distanceKm);
        const runsToday = raw.runsOnDays.includes(dayOfWeek);

        results.push({
          train: this.mapRawToTrainModel(raw),
          originDepartureTime: origStop.scheduledDeparture,
          destinationArrivalTime: destStop.scheduledArrival,
          durationMinutes,
          durationFormatted,
          distanceKm,
          dayOffset: destStop.dayOffset - origStop.dayOffset,
          runsToday,
        });
      }
    }

    // Sort by runsToday first, then by departure time
    return results.sort((a, b) => {
      if (a.runsToday && !b.runsToday) return -1;
      if (!a.runsToday && b.runsToday) return 1;
      return a.originDepartureTime.localeCompare(b.originDepartureTime);
    });
  }

  async getStationArrivals(stationCode: string): Promise<StationArrivalBoardItem[]> {
    const code = stationCode.toUpperCase().trim();
    const arrivals: StationArrivalBoardItem[] = [];

    for (const raw of this.trainsMap.values()) {
      const stopIndex = raw.stops.findIndex((s) => s.stationCode.toUpperCase() === code);
      if (stopIndex > 0) {
        const stop = raw.stops[stopIndex];
        const originStation = this.stationsMap.get(raw.sourceStationCode);

        // Generate realistic simulated delay between 0 and 25 mins
        const simulatedDelay = (parseInt(raw.trainNumber, 10) * 7) % 25;
        const expectedArrival = this.addMinutesToTime(stop.scheduledArrival, simulatedDelay);

        arrivals.push({
          trainNumber: raw.trainNumber,
          trainName: raw.name,
          originStationName: originStation?.name || raw.sourceStationCode,
          scheduledArrival: stop.scheduledArrival,
          expectedArrival,
          delayMinutes: simulatedDelay,
          platformNumber: stop.platformNumber,
          status: simulatedDelay === 0 ? 'On Time' : `Delayed by ${simulatedDelay}m`,
        });
      }
    }

    return arrivals.sort((a, b) => a.expectedArrival.localeCompare(b.expectedArrival));
  }

  async getStationDepartures(stationCode: string): Promise<StationDepartureBoardItem[]> {
    const code = stationCode.toUpperCase().trim();
    const departures: StationDepartureBoardItem[] = [];

    for (const raw of this.trainsMap.values()) {
      const stopIndex = raw.stops.findIndex((s) => s.stationCode.toUpperCase() === code);
      if (stopIndex !== -1 && stopIndex < raw.stops.length - 1) {
        const stop = raw.stops[stopIndex];
        const destStation = this.stationsMap.get(raw.destStationCode);

        const simulatedDelay = (parseInt(raw.trainNumber, 10) * 5) % 20;
        const expectedDeparture = this.addMinutesToTime(stop.scheduledDeparture, simulatedDelay);

        departures.push({
          trainNumber: raw.trainNumber,
          trainName: raw.name,
          destinationStationName: destStation?.name || raw.destStationCode,
          scheduledDeparture: stop.scheduledDeparture,
          expectedDeparture,
          delayMinutes: simulatedDelay,
          platformNumber: stop.platformNumber,
          status: simulatedDelay === 0 ? 'On Time' : `Delayed by ${simulatedDelay}m`,
        });
      }
    }

    return departures.sort((a, b) => a.expectedDeparture.localeCompare(b.expectedDeparture));
  }

  async getTrainRunningStatus(trainNumber: string, journeyDate: string): Promise<LiveStatusQueryResult | null> {
    const raw = this.trainsMap.get(trainNumber);
    if (!raw) return null;

    const trainModel = this.mapRawToTrainModel(raw);
    const totalStops = raw.stops.length;
    
    // Simulate current train location halfway through its route
    const currentStopIndex = Math.min(Math.floor(totalStops / 2), totalStops - 1);
    const currentStop = raw.stops[currentStopIndex];
    const nextStop = currentStopIndex < totalStops - 1 ? raw.stops[currentStopIndex + 1] : null;

    const simulatedDelay = (parseInt(raw.trainNumber, 10) * 3) % 18;
    const currentStation = this.stationsMap.get(currentStop.stationCode);
    const nextStation = nextStop ? this.stationsMap.get(nextStop.stationCode) : null;

    const stopsProgress = raw.stops.map((stop, idx) => {
      const stn = this.stationsMap.get(stop.stationCode);
      const isPassed = idx < currentStopIndex;
      const isCurrent = idx === currentStopIndex;
      const delay = isPassed || isCurrent ? simulatedDelay : simulatedDelay + (idx % 3);

      return {
        stopSequence: stop.stopSequence,
        stationCode: stop.stationCode,
        stationName: stn?.name || stop.stationCode,
        scheduledArrival: stop.scheduledArrival,
        actualArrival: isPassed || isCurrent ? this.addMinutesToTime(stop.scheduledArrival, delay) : undefined,
        scheduledDeparture: stop.scheduledDeparture,
        actualDeparture: isPassed ? this.addMinutesToTime(stop.scheduledDeparture, delay) : undefined,
        delayMinutes: delay,
        platformNumber: stop.platformNumber,
        isPassed,
        isCurrent,
        distanceKm: stop.distanceKm,
      };
    });

    const totalDistance = raw.stops[totalStops - 1].distanceKm;
    const distanceCovered = currentStop.distanceKm;

    return {
      runningStatus: {
        id: `status-${trainNumber}-${journeyDate}`,
        trainId: trainModel.id,
        journeyDate,
        currentStationId: currentStation?.id,
        nextStationId: nextStation?.id,
        delayMinutes: simulatedDelay,
        status: simulatedDelay === 0 ? TrainRunningStatusEnum.ON_TIME : TrainRunningStatusEnum.DELAYED,
        lastLocationName: currentStation ? `Departed ${currentStation.name}` : `Near KM ${distanceCovered}`,
        distanceCoveredKm: distanceCovered,
        distanceRemainingKm: Math.max(0, totalDistance - distanceCovered),
        sourceProvider: this.providerName,
        lastReportedAt: new Date(),
        train: trainModel,
        currentStation,
        nextStation,
      },
      stopsProgress,
      provenance: {
        source: 'MockRailwayDataProvider',
        fetchedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        dataAgeSeconds: 15,
        isDemoData: true,
        confidenceScore: 0.98,
      },
    };
  }

  async getPNRStatus(pnrNumber: string): Promise<PNRRecordModel | null> {
    if (!pnrNumber || pnrNumber.length !== 10) return null;

    const sampleTrain = this.trainsMap.get('12760') || Array.from(this.trainsMap.values())[0];
    const trainModel = this.mapRawToTrainModel(sampleTrain);

    const fromStation = this.stationsMap.get(sampleTrain.sourceStationCode);
    const toStation = this.stationsMap.get(sampleTrain.destStationCode);

    return {
      id: `pnr-${pnrNumber}`,
      pnrNumber,
      trainId: trainModel.id,
      journeyDate: '2026-08-30',
      fromStationId: fromStation?.id || 'stn-hyb',
      toStationId: toStation?.id || 'stn-mas',
      boardingStationId: fromStation?.id || 'stn-hyb',
      chartingStatus: ChartingStatus.CHART_PREPARED,
      train: trainModel,
      fromStation,
      toStation,
      boardingStation: fromStation,
      passengers: [
        {
          id: `pax-1-${pnrNumber}`,
          pnrId: `pnr-${pnrNumber}`,
          passengerNumber: 1,
          bookingStatus: 'CNF',
          currentStatus: 'CNF',
          coach: 'B2',
          berth: 21,
          berthType: BerthType.LOWER,
        },
        {
          id: `pax-2-${pnrNumber}`,
          pnrId: `pnr-${pnrNumber}`,
          passengerNumber: 2,
          bookingStatus: 'CNF',
          currentStatus: 'CNF',
          coach: 'B2',
          berth: 22,
          berthType: BerthType.MIDDLE,
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  private mapRawToTrainModel(raw: RawTrainDefinition): TrainModel {
    const sourceStation = this.stationsMap.get(raw.sourceStationCode);
    const destStation = this.stationsMap.get(raw.destStationCode);

    return {
      id: `trn-${raw.trainNumber}`,
      trainNumber: raw.trainNumber,
      name: raw.name,
      trainType: raw.trainType,
      sourceStationId: sourceStation?.id || raw.sourceStationCode,
      destinationStationId: destStation?.id || raw.destStationCode,
      runsOnDays: raw.runsOnDays,
      availableClasses: raw.availableClasses,
      isActive: true,
      sourceStation,
      destinationStation: destStation,
      stops: raw.stops.map((s) => ({
        id: `stop-${raw.trainNumber}-${s.stopSequence}`,
        trainId: `trn-${raw.trainNumber}`,
        stationId: this.stationsMap.get(s.stationCode)?.id || s.stationCode,
        stopSequence: s.stopSequence,
        scheduledArrival: s.scheduledArrival,
        scheduledDeparture: s.scheduledDeparture,
        haltMinutes: s.haltMinutes,
        distanceKm: s.distanceKm,
        platformNumber: s.platformNumber,
        dayOffset: s.dayOffset,
        station: this.stationsMap.get(s.stationCode),
      })),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  private calculateDurationMinutes(depTime: string, arrTime: string, dayOffset: number): number {
    const [depH, depM] = depTime.split(':').map(Number);
    const [arrH, arrM] = arrTime.split(':').map(Number);
    const depTotal = depH * 60 + depM;
    const arrTotal = arrH * 60 + arrM + dayOffset * 24 * 60;
    return Math.max(0, arrTotal - depTotal);
  }

  private formatMinutesToHoursMins(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins.toString().padStart(2, '0')}m`;
  }

  private addMinutesToTime(timeStr: string, minutesToAdd: number): string {
    const [h, m] = timeStr.split(':').map(Number);
    const totalMins = (h * 60 + m + minutesToAdd) % (24 * 60);
    const newH = Math.floor(totalMins / 60);
    const newM = totalMins % 60;
    return `${newH.toString().padStart(2, '0')}:${newM.toString().padStart(2, '0')}`;
  }
}
