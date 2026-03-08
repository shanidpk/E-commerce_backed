import { ConfigService } from '@nestjs/config';

export const databaseConfig = {
  imports: [],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const uri = configService.get<string>('MONGO_URI');
    if (!uri) {
      throw new Error('MONGO_URI environment variable is not defined');
    }
    return { uri };
  },
};