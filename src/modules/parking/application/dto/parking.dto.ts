import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  IsEnum,
  IsOptional,
  Min,
  MaxLength,
} from 'class-validator';
import { ParkingMapStatus } from '../../domain/entities/parking-map.entity';

export class CreateParkingMapDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  address: string;

  @IsInt()
  @Min(1)
  totalFloors: number;

  @IsInt()
  @Min(0)
  @IsPositive()
  totalSlots: number;

  @IsEnum(ParkingMapStatus)
  @IsOptional()
  status?: ParkingMapStatus;
}

export class UpdateParkingMapDto {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  name?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  address?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  totalFloors?: number;

  @IsInt()
  @Min(0)
  @IsPositive()
  @IsOptional()
  totalSlots?: number;

  @IsEnum(ParkingMapStatus)
  @IsOptional()
  status?: ParkingMapStatus;
}

export class ParkingMapResponseDto {
  id: string;
  name: string;
  address: string;
  totalFloors: number;
  status: ParkingMapStatus;
  createdAt: Date;
  updatedAt: Date;
  floors?: any[];
}
