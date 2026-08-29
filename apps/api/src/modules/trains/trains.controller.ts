import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { TrainsService } from './trains.service';
import { SearchTrainsDto } from './dto/search-trains.dto';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Trains')
@Controller('trains')
export class TrainsController {
  constructor(private readonly trainsService: TrainsService) {}

  @Public()
  @Get('search')
  @ApiOperation({ summary: 'Search trains between origin and destination stations on date' })
  async search(@Query() dto: SearchTrainsDto) {
    return this.trainsService.searchTrains(dto);
  }

  @Public()
  @Get(':trainNumber')
  @ApiOperation({ summary: 'Get train details by train number' })
  @ApiParam({ name: 'trainNumber', example: '12760' })
  async getTrainByNumber(@Param('trainNumber') trainNumber: string) {
    return this.trainsService.getTrainByNumber(trainNumber);
  }

  @Public()
  @Get(':trainNumber/route')
  @ApiOperation({ summary: 'Get train route and stop schedule' })
  @ApiParam({ name: 'trainNumber', example: '12760' })
  async getTrainRoute(@Param('trainNumber') trainNumber: string) {
    return this.trainsService.getTrainRoute(trainNumber);
  }
}
