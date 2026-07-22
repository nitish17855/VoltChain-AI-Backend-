import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsBoolean, IsNumber, IsOptional, Min } from 'class-validator';
import { FleetVehicleDto } from './fleet-vehicle.dto';

export class RecommendEvRequestDto extends FleetVehicleDto {
  @ApiProperty({ required: false, description: 'Number of top recommendations to return' })
  @IsNumber()
  @IsOptional()
  @Min(1)
  top_n?: number;

  @ApiProperty({ required: false, description: 'City name to evaluate deployment readiness' })
  @IsString()
  @IsOptional()
  city?: string;
}

export class RecommendEvResponseDto {
  @ApiProperty()
  @IsArray()
  recommendations: any[];

  @ApiProperty({ required: false })
  @IsOptional()
  deployment?: any;
}

export class DeploymentInfoResponseDto {
  @ApiProperty()
  @IsBoolean()
  available: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  manufacturer?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  deployment_status?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  status_label?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  charging_stations?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  fast_charging_available?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  service_centers?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  average_lead_time_days?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  spare_parts?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  message?: string;
}

export class SupportedCitiesResponseDto {
  @ApiProperty()
  @IsArray()
  cities: string[];
}
