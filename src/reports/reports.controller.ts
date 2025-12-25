import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDTO } from './DTOs/createReportDTO';
import { CurrentUser } from 'src/decorators/currentUser.decorator';
import { User } from 'src/users/users.entity';
import { AuthGuard } from 'src/guards/auth.guard';
import { Serialize } from 'src/interceptors/serialize.interceptor';
import { ReportResponseDTO } from './DTOs/reportResponseDTO';
import { AdminGuard } from 'src/guards/admin.guard';
import { GetEstimateDTO } from './DTOs/getEstimateDTO';

@Controller('/reports')
export class ReportsController {
  constructor(private reportService: ReportsService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Serialize(ReportResponseDTO)
  createReport(@Body() body: CreateReportDTO, @CurrentUser() user: User) {
    return this.reportService.create(body, user);
  }

  @Patch('/:id')
  @UseGuards(AdminGuard)
  approveReport(@Param('id') id: string, @Body() body: { approved: boolean }) {
    this.reportService.approve(Number(id), body.approved);
  }

  @Get()
  getEstimatedReports(@Query() query: GetEstimateDTO) {
    return this.reportService.getEstimate(query);
  }
}
