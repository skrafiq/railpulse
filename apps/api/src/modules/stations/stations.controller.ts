import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiParam } from '@nestjs/swagger';
import { StationsService } from './stations.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Stations')
@Controller('stations')
export class StationsController {
  constructor(private readonly stationsService: StationsService) {}

  @Public()
  @Get('search')
  @ApiOperation({ summary: 'Search stations by code, name, or city' })
  @ApiQuery({ name: 'q', required: false, description: 'Search term (e.g. HYB, Delhi, Mumbai)' })
  async search(@Query('q') q: string) {
    return this.stationsService.searchStations(q || '');
  }

  @Public()
  @Get('featured')
  @ApiOperation({ summary: 'Get major junction/terminal featured stations' })
  async getFeatured() {
    return this.stationsService.getFeaturedStations();
  }

  @Public()
  @Get(':stationCode')
  @ApiOperation({ summary: 'Get station details and amenities by station code' })
  @ApiParam({ name: 'stationCode', example: 'NDLS', description: 'Station alpha code' })
  async getStationByCode(@Param('stationCode') stationCode: string) {
    return this.stationsService.getStationByCode(stationCode);
  }

  @Public()
  @Get(':stationCode/arrivals')
  @ApiOperation({ summary: 'Get live expected arrivals board for station' })
  @ApiParam({ name: 'stationCode', example: 'MAS' })
  async getArrivals(@Param('stationCode') stationCode: string) {
    return this.stationsService.getStationArrivals(stationCode);
  }

  @Public()
  @Get(':stationCode/departures')
  @ApiOperation({ summary: 'Get live expected departures board for station' })
  @ApiParam({ name: 'stationCode', example: 'HYB' })
  async getDepartures(@Param('stationCode') stationCode: string) {
    return this.stationsService.getStationDepartures(stationCode);
  }
}
