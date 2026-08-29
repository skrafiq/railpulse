import {
  StationModel,
  TrainModel,
  TrainRunningStatusModel,
  PNRRecordModel,
} from './models';

export interface DataProvenanceMeta {
  source: 'MockRailwayDataProvider' | 'OfficialRailwayDataProvider' | 'ThirdPartyRailwayDataProvider';
  fetchedAt: string;
  lastUpdated: string;
  dataAgeSeconds: number;
  isDemoData: boolean;
  confidenceScore: number; // 0.0 - 1.0
}

export interface TrainSearchResultItem {
  train: TrainModel;
  originDepartureTime: string;
  destinationArrivalTime: string;
  durationFormatted: string;
  durationMinutes: number;
  distanceKm: number;
  dayOffset: number;
  runsToday: boolean;
}

export interface StationArrivalBoardItem {
  trainNumber: string;
  trainName: string;
  originStationName: string;
  scheduledArrival: string;
  expectedArrival: string;
  delayMinutes: number;
  platformNumber?: number | null;
  status: string;
}

export interface StationDepartureBoardItem {
  trainNumber: string;
  trainName: string;
  destinationStationName: string;
  scheduledDeparture: string;
  expectedDeparture: string;
  delayMinutes: number;
  platformNumber?: number | null;
  status: string;
}

export interface LiveStatusQueryResult {
  runningStatus: TrainRunningStatusModel;
  stopsProgress: {
    stopSequence: number;
    stationCode: string;
    stationName: string;
    scheduledArrival: string;
    actualArrival?: string;
    scheduledDeparture: string;
    actualDeparture?: string;
    delayMinutes: number;
    platformNumber?: number | null;
    isPassed: boolean;
    isCurrent: boolean;
    distanceKm: number;
  }[];
  provenance: DataProvenanceMeta;
}

export interface RailwayDataProvider {
  readonly providerName: string;
  readonly isMock: boolean;

  searchTrains(originCode: string, destCode: string, journeyDate: string): Promise<TrainSearchResultItem[]>;
  getTrainByNumber(trainNumber: string): Promise<TrainModel | null>;
  getTrainRunningStatus(trainNumber: string, journeyDate: string): Promise<LiveStatusQueryResult | null>;
  getStationByCode(stationCode: string): Promise<StationModel | null>;
  getStationArrivals(stationCode: string): Promise<StationArrivalBoardItem[]>;
  getStationDepartures(stationCode: string): Promise<StationDepartureBoardItem[]>;
  getPNRStatus(pnrNumber: string): Promise<PNRRecordModel | null>;
}
