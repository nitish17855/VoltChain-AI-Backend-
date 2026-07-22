import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { ReadinessController } from './controllers/readiness.controller';
import { RecommendationController } from './controllers/recommendation.controller';
import { BatteryController } from './controllers/battery.controller';
import { TcoController } from './controllers/tco.controller';
import { MlService } from './services/ml.service';
import { MlApiService } from './services/ml-api.service';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [
    ReadinessController,
    RecommendationController,
    BatteryController,
    TcoController,
  ],
  providers: [MlService, MlApiService],
})
export class MlModule {}
