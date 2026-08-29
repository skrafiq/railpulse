import {
  StationModel,
  TrainModel,
  TrainSearchResultItem,
  LiveStatusQueryResult,
  StationArrivalBoardItem,
  StationDepartureBoardItem,
  PNRRecordModel,
} from '@railpulse/types';

export const RAILWAY_DATA_PROVIDER = 'RAILWAY_DATA_PROVIDER';

export interface IRailwayDataProvider {
  readonly providerName: string;
  readonly isMock: boolean;

  searchTrains(originCode: string, destCode: string, journeyDate: string): Promise<TrainSearchResultItem[]>;
  getTrainByNumber(trainNumber: string): Promise<TrainModel | null>;
  getTrainRoute(trainNumber: string): Promise<TrainModel | null>;
  getTrainRunningStatus(trainNumber: string, journeyDate: string): Promise<LiveStatusQueryResult | null>;
  getStationByCode(stationCode: string): Promise<StationModel | null>;
  getAllStations(): Promise<StationModel[]>;
  searchStations(query: string): Promise<StationModel[]>;
  getStationArrivals(stationCode: string): Promise<StationArrivalBoardItem[]>;
  getStationDepartures(stationCode: string): Promise<StationDepartureBoardItem[]>;
  getPNRStatus(pnrNumber: string): Promise<PNRRecordModel | null>;
}
