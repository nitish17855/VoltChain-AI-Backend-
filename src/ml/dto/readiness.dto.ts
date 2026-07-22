import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class ReadinessScoreResponseDto {
  @ApiProperty()
  @IsNumber()
  fleet_readiness_score: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  readiness_band?: string;
}
