import {
  UserRole,
  TrainType,
  TrainClass,
  RunningDay,
  TrainRunningStatusEnum,
  ChartingStatus,
  BerthType,
  AlertType,
  NotificationChannel,
  FavoriteType,
  JourneyStatus,
  AnnouncementSeverity,
  UserReportType,
  ReportStatus,
} from './enums';

export interface StationFacility {
  wifi: boolean;
  waitingRoom: boolean;
  foodCourt: boolean;
  parking: boolean;
  restrooms: boolean;
  atm: boolean;
  medical: boolean;
  wheelchairAccessible: boolean;
  cloakRoom?: boolean;
  retiringRoom?: boolean;
}

export interface StationModel {
  id: string;
  code: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  facilities: StationFacility;
  isActive: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface TrainStopModel {
  id: string;
  trainId: string;
  stationId: string;
  stopSequence: number;
  scheduledArrival: string; // "HH:mm"
  scheduledDeparture: string; // "HH:mm"
  expectedArrival?: string;
  expectedDeparture?: string;
  actualArrival?: string;
  actualDeparture?: string;
  haltMinutes: number;
  distanceKm: number;
  platformNumber?: number | null;
  dayOffset: number;
  station?: StationModel;
}

export interface TrainModel {
  id: string;
  trainNumber: string;
  name: string;
  trainType: TrainType;
  sourceStationId: string;
  destinationStationId: string;
  runsOnDays: RunningDay[];
  availableClasses: TrainClass[];
  isActive: boolean;
  sourceStation?: StationModel;
  destinationStation?: StationModel;
  stops?: TrainStopModel[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface TrainRunningStatusModel {
  id: string;
  trainId: string;
  journeyDate: string; // YYYY-MM-DD
  currentStationId?: string | null;
  nextStationId?: string | null;
  delayMinutes: number;
  status: TrainRunningStatusEnum;
  lastLocationName: string;
  distanceCoveredKm: number;
  distanceRemainingKm: number;
  sourceProvider: string;
  lastReportedAt: Date | string;
  train?: TrainModel;
  currentStation?: StationModel;
  nextStation?: StationModel;
}

export interface PNRPassengerModel {
  id: string;
  pnrId: string;
  passengerNumber: number;
  bookingStatus: string;
  currentStatus: string;
  coach?: string | null;
  berth?: number | null;
  berthType?: BerthType | null;
}

export interface PNRRecordModel {
  id: string;
  pnrNumber: string;
  trainId: string;
  journeyDate: string;
  fromStationId: string;
  toStationId: string;
  boardingStationId: string;
  chartingStatus: ChartingStatus;
  passengers: PNRPassengerModel[];
  train?: TrainModel;
  fromStation?: StationModel;
  toStation?: StationModel;
  boardingStation?: StationModel;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface UserModel {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string | null;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface AlertModel {
  id: string;
  userId: string;
  trainId: string;
  journeyDate: string;
  alertType: AlertType;
  delayThresholdMinutes: number;
  channel: NotificationChannel;
  isTriggered: boolean;
  triggeredAt?: Date | string | null;
  isActive: boolean;
  train?: TrainModel;
}

export interface FavoriteModel {
  id: string;
  userId: string;
  itemType: FavoriteType;
  targetId: string;
  metadata?: Record<string, any>;
  createdAt: Date | string;
}

export interface JourneyModel {
  id: string;
  userId: string;
  trainId: string;
  fromStationId: string;
  toStationId: string;
  journeyDate: string;
  pnrNumber?: string | null;
  status: JourneyStatus;
  train?: TrainModel;
  fromStation?: StationModel;
  toStation?: StationModel;
}
