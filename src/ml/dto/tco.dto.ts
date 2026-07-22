import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsPositive, IsObject, Min } from 'class-validator';

export class TcoComparisonRequestDto {
  @ApiProperty()
  @IsNumber()
  @IsPositive()
  annual_distance_km: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  selected_model: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  selected_manufacturer: string;

  @ApiProperty()
  @IsObject()
  @IsNotEmpty()
  battery_projection: Record<string, any>;

  @ApiProperty()
  @IsNumber()
  @IsPositive()
  years: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  usage_growth_percent: number;
}
