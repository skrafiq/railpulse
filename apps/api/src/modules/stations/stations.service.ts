import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { RAILWAY_DATA_PROVIDER, IRailwayDataProvider } from '../../providers/railway-data.interface';

@Injectable()
export class StationsService {
  constructor(
    @Inject(RAILWAY_DATA_PROVIDER)
    private readonly dataProvider: IRailwayDataProvider,
  ) {}

  async searchStations(query: string) {
    return this.dataProvider.searchStations(query);
  }

  async getAllStations() {
    return this.dataProvider.getAllStations();
  }

  async getStationByCode(code: string) {
    const station = await this.dataProvider.getStationByCode(code);
    if (!station) {
      throw new NotFoundException(`Station with code ${code.toUpperCase()} was not found.`);
    }
    return station;
  }

  async getStationArrivals(code: string) {
    await this.getStationByCode(code); // verify exists
    return this.dataProvider.getStationArrivals(code);
  }

  async getStationDepartures(code: string) {
    await this.getStationByCode(code); // verify exists
    return this.dataProvider.getStationDepartures(code);
  }

  async getFeaturedStations() {
    const all = await this.dataProvider.getAllStations();
    // Return key metro junctions
    const featuredCodes = ['NDLS', 'HYB', 'MAS', 'MMCT', 'SBC', 'HWH', 'PNBE', 'ADI', 'BSB', 'PUNE'];
    return all.filter((s) => featuredCodes.includes(s.code));
  }
}
