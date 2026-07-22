import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MlService } from '../services/ml.service';
import { FleetVehicleDto } from '../dto/fleet-vehicle.dto';
import { ReadinessScoreResponseDto } from '../dto/readiness.dto';

@ApiTags('Readiness')
@Controller('readiness-score')
export class ReadinessController {
  constructor(private readonly mlService: MlService) {}

  @Post()
  @ApiOperation({ summary: 'Calculate fleet readiness score and band' })
  @ApiResponse({ status: 200, description: 'Successful response', type: ReadinessScoreResponseDto })
  async getReadinessScore(@Body() fleetVehicle: FleetVehicleDto) {
    return this.mlService.getReadinessScore(fleetVehicle);
  }
}
