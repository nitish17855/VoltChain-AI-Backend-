import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MlService } from '../services/ml.service';
import { BatteryProjectionRequestDto } from '../dto/battery.dto';

@ApiTags('Battery')
@Controller('battery-projection')
export class BatteryController {
  constructor(private readonly mlService: MlService) {}

  @Post()
  @ApiOperation({ summary: 'Get battery projection data' })
  @ApiResponse({ status: 200, description: 'Successful response' })
  async getBatteryProjection(@Body() projectionData: BatteryProjectionRequestDto) {
    return this.mlService.getBatteryProjection(projectionData);
  }
}
