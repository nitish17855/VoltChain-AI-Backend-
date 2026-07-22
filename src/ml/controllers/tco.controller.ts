import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MlService } from '../services/ml.service';
import { TcoComparisonRequestDto } from '../dto/tco.dto';

@ApiTags('TCO Comparison')
@Controller('tco-comparison')
export class TcoController {
  constructor(private readonly mlService: MlService) {}

  @Post()
  @ApiOperation({ summary: 'Get Total Cost of Ownership comparison' })
  @ApiResponse({ status: 200, description: 'Successful response' })
  async getTcoComparison(@Body() tcoData: TcoComparisonRequestDto) {
    return this.mlService.getTcoComparison(tcoData);
  }
}
