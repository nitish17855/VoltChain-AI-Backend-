import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MlModule } from './ml/ml.module';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    MlModule,
  ],
})
export class AppModule {}
