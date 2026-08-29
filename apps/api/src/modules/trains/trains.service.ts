import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { RAILWAY_DATA_PROVIDER, IRailwayDataProvider } from '../../providers/railway-data.interface';
import { SearchTrainsDto } from './dto/search-trains.dto';

@Injectable()
export class TrainsService {
  constructor(
    @Inject(RAILWAY_DATA_PROVIDER)
    private readonly dataProvider: IRailwayDataProvider,
  ) {}

  async searchTrains(dto: SearchTrainsDto) {
    let results = await this.dataProvider.searchTrains(dto.origin, dto.destination, dto.date);

    // Apply optional filter: Train Type
    if (dto.trainType) {
      const typeFilter = dto.trainType.toUpperCase();
      results = results.filter((r) => r.train.trainType === typeFilter);
    }

    // Apply optional filter: Travel Class
    if (dto.travelClass) {
      const classFilter = dto.travelClass.toUpperCase();
      results = results.filter((r) => (r.train.availableClasses as string[]).includes(classFilter));
    }

    return {
      origin: dto.origin.toUpperCase(),
      destination: dto.destination.toUpperCase(),
      journeyDate: dto.date,
      totalTrains: results.length,
      trains: results,
    };
  }

  async getTrainByNumber(trainNumber: string) {
    const train = await this.dataProvider.getTrainByNumber(trainNumber);
    if (!train) {
      throw new NotFoundException(`Train number ${trainNumber} was not found.`);
    }
    return train;
  }

  async getTrainRoute(trainNumber: string) {
    const train = await this.dataProvider.getTrainRoute(trainNumber);
    if (!train) {
      throw new NotFoundException(`Route for train number ${trainNumber} was not found.`);
    }
    return train;
  }
}
