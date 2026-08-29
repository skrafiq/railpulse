import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RAILWAY_DATA_PROVIDER } from './railway-data.interface';
import { MockRailwayDataProvider } from './mock/mock-railway-data.provider';

export const RailwayDataProviderFactory: Provider = {
  provide: RAILWAY_DATA_PROVIDER,
  useFactory: (configService: ConfigService, mockProvider: MockRailwayDataProvider) => {
    const providerType = configService.get<string>('railway.provider', 'mock');
    // Extendable: if (providerType === 'official') return officialProvider;
    return mockProvider;
  },
  inject: [ConfigService, MockRailwayDataProvider],
};
