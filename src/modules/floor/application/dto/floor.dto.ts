import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsEnum,
  IsOptional,
  Min,
  MaxLength,
} from 'class-validator';
import { FloorStatus } from '../../domain/entities/floor.entity';

export class CreateFloorDto {
  @IsInt()
  @Min(0)
  floorNumber: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  floorName: string;

  @IsInt()
  @Min(0)
  totalSlots: number;

  @IsEnum(FloorStatus)
  @IsOptional()
  status?: FloorStatus;
}

export class UpdateFloorDto {
  @IsInt()
  @Min(0)
  @IsOptional()
  floorNumber?: number;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  floorName?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  totalSlots?: number;

  @IsEnum(FloorStatus)
  @IsOptional()
  status?: FloorStatus;
}

export class FloorResponseDto {
  id: string;
  parkingMapId: string;
  floorNumber: number;
  floorName: string;
  totalSlots: number;
  status: FloorStatus;
  createdAt: Date;
  updatedAt: Date;
  slots?: any[];
}
