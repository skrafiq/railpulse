import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SearchTrainsDto {
  @ApiProperty({ example: 'HYB', description: 'Origin station code' })
  @IsString()
  @IsNotEmpty({ message: 'Origin station code is required.' })
  origin: string;

  @ApiProperty({ example: 'MAS', description: 'Destination station code' })
  @IsString()
  @IsNotEmpty({ message: 'Destination station code is required.' })
  destination: string;

  @ApiProperty({ example: '2026-08-30', description: 'Journey date in YYYY-MM-DD format' })
  @IsString()
  @IsNotEmpty({ message: 'Journey date is required.' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Journey date must be in YYYY-MM-DD format.' })
  date: string;

  @ApiProperty({ required: false, example: 'SUPERFAST', description: 'Filter by train type' })
  @IsOptional()
  @IsString()
  trainType?: string;

  @ApiProperty({ required: false, example: '3A', description: 'Filter by coach class (e.g. 1A, 2A, 3A, SL)' })
  @IsOptional()
  @IsString()
  travelClass?: string;
}
