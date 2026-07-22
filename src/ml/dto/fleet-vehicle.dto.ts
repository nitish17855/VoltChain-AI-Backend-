import { IsNumber, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FleetVehicleDto {
  @ApiProperty({ description: 'Vehicle weight class ID (e.g. 7)' })
  @IsNumber()
  @IsPositive()
  class_id: number;

  @ApiProperty({ description: 'Vocation/use-case ID (e.g. 10)' })
  @IsNumber()
  @IsPositive()
  voc_id: number;

  @ApiProperty({ description: 'Vehicle type ID (e.g. 5)' })
  @IsNumber()
  @IsPositive()
  type_id: number;

  @ApiProperty({ description: 'Drivetrain ID (e.g. 0)' })
  @IsNumber()
  @Min(0)
  drive_id: number;

  @ApiProperty({ description: 'Current fuel type ID (e.g. 1)' })
  @IsNumber()
  @Min(0)
  fuel_id: number;

  @ApiProperty({ description: 'Number of trips recorded' })
  @IsNumber()
  @IsPositive()
  trip_count: number;

  @ApiProperty({ description: 'Total distance traveled in MILES' })
  @IsNumber()
  @IsPositive()
  distance_total: number;

  @ApiProperty({ description: 'Total active driving duration in seconds' })
  @IsNumber()
  @IsPositive()
  driving_time_seconds: number;

  @ApiProperty({ description: 'Average speed while driving in mph' })
  @IsNumber()
  @IsPositive()
  driving_average_speed: number;

  @ApiProperty({ description: 'Average speed including stops/idle in mph' })
  @IsNumber()
  @IsPositive()
  total_average_speed: number;

  @ApiProperty({ description: 'Total number of observed stops' })
  @IsNumber()
  @Min(0)
  total_stops: number;

  @ApiProperty({ description: 'Average stop length in seconds' })
  @IsNumber()
  @Min(0)
  average_stop_duration: number;

  @ApiProperty({ description: 'Percentage of time spent at zero speed (idle)' })
  @IsNumber()
  @Min(0)
  percent_zero: number;

  @ApiProperty({ description: 'Cumulative elevation gained in feet' })
  @IsNumber()
  @Min(0)
  total_elevation_gained: number;

  @ApiProperty({ description: 'Steepest road grade encountered (decimal ratio, e.g. 0.18)' })
  @IsNumber()
  @Min(0)
  max_road_grade: number;

  @ApiProperty({ description: 'Harsh acceleration events frequency per mile' })
  @IsNumber()
  @Min(0)
  acceleration_events_per_mile: number;

  @ApiProperty({ description: 'Harsh braking events frequency per mile' })
  @IsNumber()
  @Min(0)
  deceleration_events_per_mile: number;

  @ApiProperty({ description: 'Average acceleration magnitude in ft/s²' })
  @IsNumber()
  @Min(0)
  average_acceleration_ft_per_second_squared: number;
}
