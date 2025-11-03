import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { FloorEntity } from '../../../floor/domain/entities/floor.entity';
import { ParkingMapEntity } from '../../../parking/domain/entities/parking-map.entity';

export enum SlotSize {
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM',
  LARGE = 'LARGE',
}

export enum SlotType {
  STANDARD = 'STANDARD',
  DISABLED = 'DISABLED',
  ELECTRIC = 'ELECTRIC',
  MOTORCYCLE = 'MOTORCYCLE',
}

export enum SlotStatus {
  AVAILABLE = 'AVAILABLE',
  INACTIVE = 'INACTIVE',
  OCCUPIED = 'OCCUPIED',
  RESERVED = 'RESERVED',
  MAINTENANCE = 'MAINTENANCE',
  OUT_OF_SERVICE = 'OUT_OF_SERVICE',
}

@Entity('slots')
export class SlotEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', name: 'floor_id' })
  floorId: string;

  @Column({ type: 'uuid', name: 'parking_map_id' })
  parkingMapId: string;

  @Column({ type: 'varchar', length: 50, name: 'slot_number' })
  slotNumber: string;

  @Column({ type: 'varchar', length: 255, name: 'slot_name' })
  slotName: string;

  @Column({
    type: 'enum',
    enum: SlotSize,
    default: SlotSize.MEDIUM,
  })
  size: SlotSize;

  @Column({
    type: 'enum',
    enum: SlotType,
    default: SlotType.STANDARD,
  })
  type: SlotType;

  @Column({
    type: 'enum',
    enum: SlotStatus,
    default: SlotStatus.AVAILABLE,
  })
  status: SlotStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'position_x' })
  positionX: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'position_y' })
  positionY: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  width: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  height: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  rotation: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => FloorEntity, (floor) => floor.slots, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'floor_id' })
  floor: FloorEntity;

  @ManyToOne(() => ParkingMapEntity, (parking) => parking.slots, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'parking_map_id' })
  parkingMap: ParkingMapEntity;
}
