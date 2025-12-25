import {
  IsLatitude,
  IsLongitude,
  IsNumber,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateReportDTO {
  @IsString()
  make: string;

  @IsString()
  model: string;

  @IsNumber()
  @Min(1980)
  @Max(2050)
  year: number;

  @IsNumber()
  @Min(5000)
  @Max(5000000)
  price: number;

  @IsNumber()
  @Min(100)
  @Max(5000000)
  mileage: number;

  @IsLatitude()
  lat: number;

  @IsLongitude()
  long: number;
}
