import { Injectable } from '@nestjs/common';
import { MlApiService } from './ml-api.service';
import { FleetVehicleDto } from '../dto/fleet-vehicle.dto';
import { BatteryProjectionRequestDto } from '../dto/battery.dto';
import { TcoComparisonRequestDto } from '../dto/tco.dto';
import { RecommendEvRequestDto } from '../dto/recommendation.dto';
import {
  MlReadinessResponse,
  MlRecommendationResponse,
  MlDeploymentInfoResponse,
  MlSupportedCitiesResponse,
  MlBatteryProjectionResponse,
  MlTcoComparisonResponse,
} from '../interfaces/ml-response.interface';

@Injectable()
export class MlService {
  constructor(private readonly mlApiService: MlApiService) {}

  async getReadinessScore(
    fleetVehicle: FleetVehicleDto,
  ): Promise<{ fleet_readiness_score: number; readiness_band: string }> {
    const response = await this.mlApiService.post<MlReadinessResponse>(
      '/readiness-score',
      fleetVehicle,
    );

    return {
      fleet_readiness_score: response.fleet_readiness_score,
      readiness_band: response.readiness_band,
    };
  }

  async getRecommendations(recommendEvDto: RecommendEvRequestDto): Promise<MlRecommendationResponse> {
    return this.mlApiService.post<MlRecommendationResponse>('/recommend-ev', recommendEvDto);
  }

  async getDeploymentInfo(manufacturer: string, city: string): Promise<MlDeploymentInfoResponse> {
    return this.mlApiService.get<MlDeploymentInfoResponse>('/deployment-info', {
      manufacturer,
      city,
    });
  }

  async getSupportedCities(): Promise<MlSupportedCitiesResponse> {
    return this.mlApiService.get<MlSupportedCitiesResponse>('/supported-cities');
  }

  async getBatteryProjection(
    projectionData: BatteryProjectionRequestDto,
  ): Promise<MlBatteryProjectionResponse> {
    return this.mlApiService.post<MlBatteryProjectionResponse>(
      '/battery-projection',
      projectionData,
    );
  }

  async getTcoComparison(tcoData: TcoComparisonRequestDto): Promise<MlTcoComparisonResponse> {
    return this.mlApiService.post<MlTcoComparisonResponse>('/tco-comparison', tcoData);
  }
}
