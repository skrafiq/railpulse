import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RAILWAY_DATA_PROVIDER } from './railway-data.interface';
import { MockRailwayDataProvider } from './mock/mock-railway-data.provider';
import { RailwayDataProviderFactory } from './railway-data.provider';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [MockRailwayDataProvider, RailwayDataProviderFactory],
  exports: [RAILWAY_DATA_PROVIDER, MockRailwayDataProvider],
})
export class RailwayDataModule {}
