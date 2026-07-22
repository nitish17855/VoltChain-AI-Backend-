import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { MlService } from '../services/ml.service';
import {
  RecommendEvRequestDto,
  RecommendEvResponseDto,
  DeploymentInfoResponseDto,
  SupportedCitiesResponseDto,
} from '../dto/recommendation.dto';

@ApiTags('Recommendations & Deployment')
@Controller()
export class RecommendationController {
  constructor(private readonly mlService: MlService) {}

  @Post('recommend-ev')
  @ApiOperation({ summary: 'Get EV recommendations for a fleet vehicle' })
  @ApiResponse({ status: 200, description: 'Successful response', type: RecommendEvResponseDto })
  async recommendEv(@Body() recommendEvDto: RecommendEvRequestDto) {
    return this.mlService.getRecommendations(recommendEvDto);
  }

  @Get('deployment-info')
  @ApiOperation({ summary: 'Get EV deployment information' })
  @ApiQuery({ name: 'manufacturer', required: true, type: String })
  @ApiQuery({ name: 'city', required: true, type: String })
  @ApiResponse({ status: 200, description: 'Successful response', type: DeploymentInfoResponseDto })
  async getDeploymentInfo(
    @Query('manufacturer') manufacturer: string,
    @Query('city') city: string,
  ) {
    return this.mlService.getDeploymentInfo(manufacturer, city);
  }

  @Get('supported-cities')
  @ApiOperation({ summary: 'Get list of supported cities' })
  @ApiResponse({ status: 200, description: 'Successful response', type: SupportedCitiesResponseDto })
  async getSupportedCities() {
    return this.mlService.getSupportedCities();
  }
}
