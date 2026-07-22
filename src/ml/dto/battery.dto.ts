import { ApiProperty } from '@nestjs/swagger';
import { ValidateNested, IsString, IsNotEmpty, IsNumber, IsPositive, IsObject, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { FleetVehicleDto } from './fleet-vehicle.dto';

export class BatteryProjectionRequestDto {
  @ApiProperty({ type: FleetVehicleDto })
  @ValidateNested()
  @Type(() => FleetVehicleDto)
  @IsObject()
  @IsNotEmpty()
  fleet_vehicle: FleetVehicleDto;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  selected_model: string;

  @ApiProperty()
  @IsNumber()
  @IsPositive()
  vehicle_age: number;

  @ApiProperty()
  @IsNumber()
  @IsPositive()
  odometer: number;

  @ApiProperty({ required: false, default: 5 })
  @IsNumber()
  @IsOptional()
  @Min(1)
  years_ahead?: number;
}
