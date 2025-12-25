import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Report } from './reports.entity';
import { Repository } from 'typeorm';
import { CreateReportDTO } from './DTOs/createReportDTO';
import { User } from 'src/users/users.entity';
import { GetEstimateDTO } from './DTOs/getEstimateDTO';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report) private reportRepository: Repository<Report>,
  ) {}

  create(body: CreateReportDTO, user: User) {
    const newReport = this.reportRepository.create({
      ...body,
      user,
    });
    return this.reportRepository.save(newReport);
  }

  async approve(id: number, approved: boolean) {
    const findReport = await this.reportRepository.findOne({
      where: {
        id,
      },
      relations: ['user'],
    });
    if (!findReport) {
      throw new NotFoundException('Report not found');
    }
    findReport.approved = approved;
    return this.reportRepository.save(findReport);
  }

  async getEstimate(query: GetEstimateDTO) {
    return this.reportRepository
      .createQueryBuilder()
      .select('ROUND(AVG(price), 2)', 'price')
      .where('approved IS TRUE')
      .andWhere('make = :make', { make: query.make })
      .andWhere('model = :model', { model: query.model })
      .andWhere('year - :year BETWEEN -3 AND 3', { year: query.year })
      .andWhere('lat - :lat BETWEEN -5 AND 5', { lat: query.lat })
      .andWhere('long - :long BETWEEN -5 AND 5', { long: query.long })
      .orderBy('ABS(mileage - :mileage)', 'DESC')
      .setParameters({ mileage: query.mileage })
      .limit(3)
      .getRawOne();
  }
}
