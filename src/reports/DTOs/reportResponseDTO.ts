import { Expose, Transform } from 'class-transformer';

export class ReportResponseDTO {
  @Expose()
  make: string;

  @Expose()
  model: string;

  @Expose()
  year: number;

  @Expose()
  price: number;

  @Expose()
  mileage: number;

  @Expose()
  lat: number;

  @Expose()
  long: number;

  @Expose()
  approved: boolean;

  @Expose()
  @Transform(({ obj }) => obj.user.id)
  userId: number;
}
