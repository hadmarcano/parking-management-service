import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsUUID,
  IsNumber,
  MaxLength,
  Min,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  SlotSize,
  SlotType,
  SlotStatus,
} from '../../domain/entities/slot.entity';

export class CreateSlotDto {
  // @IsUUID()
  // @IsNotEmpty()
  // floorId: string;

  // @IsUUID()
  // @IsNotEmpty()
  // parkingMapId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  slotNumber: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  slotName: string;

  @IsEnum(SlotSize)
  @IsOptional()
  size?: SlotSize;

  @IsEnum(SlotType)
  @IsOptional()
  type?: SlotType;

  @IsEnum(SlotStatus)
  @IsOptional()
  status?: SlotStatus;

  @IsNumber()
  @Min(0)
  positionX: number;

  @IsNumber()
  @Min(0)
  positionY: number;

  @IsNumber()
  @Min(0)
  width: number;

  @IsNumber()
  @Min(0)
  height: number;

  @IsNumber()
  @IsOptional()
  rotation?: number;
}

export class UpdateSlotDto {
  @IsString()
  @IsOptional()
  @MaxLength(50)
  slotNumber?: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  slotName?: string;

  @IsEnum(SlotSize)
  @IsOptional()
  size?: SlotSize;

  @IsEnum(SlotType)
  @IsOptional()
  type?: SlotType;

  @IsEnum(SlotStatus)
  @IsOptional()
  status?: SlotStatus;

  @IsNumber()
  @IsOptional()
  positionX?: number;

  @IsNumber()
  @IsOptional()
  positionY?: number;

  @IsNumber()
  @IsOptional()
  width?: number;

  @IsNumber()
  @IsOptional()
  height?: number;

  @IsNumber()
  @IsOptional()
  rotation?: number;
}

export class UpdateSlotStatusDto {
  @IsEnum(SlotStatus)
  @IsNotEmpty()
  status: SlotStatus;
}

export class BulkCreateSlotDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSlotDto)
  slots: CreateSlotDto[];
}

export class SlotResponseDto {
  id: string;
  floorId: string;
  parkingMapId: string;
  slotNumber: string;
  slotName: string;
  size: SlotSize;
  type: SlotType;
  status: SlotStatus;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  rotation: number;
  createdAt: Date;
  updatedAt: Date;
}

export class SlotStatisticsDto {
  parkingMapId: string;
  totalSlots: number;
  available: number;
  occupied: number;
  reserved: number;
  maintenance: number;
  outOfService: number;
  bySize: {
    small: number;
    medium: number;
    large: number;
  };
  byType: {
    standard: number;
    disabled: number;
    electric: number;
    motorcycle: number;
  };
}
