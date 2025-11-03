import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { ParkingMapEntity } from '../../../parking/domain/entities/parking-map.entity';
import { SlotEntity } from '../../../slot/domain/entities/slot.entity';

export enum FloorStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  MAINTENANCE = 'MAINTENANCE',
}

@Entity('floors')
export class FloorEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', name: 'parking_map_id' })
  parkingMapId: string;

  @Column({ type: 'integer', name: 'floor_number' })
  floorNumber: number;

  @Column({ type: 'varchar', length: 255, name: 'floor_name' })
  floorName: string;

  @Column({ type: 'integer', name: 'total_slots' })
  totalSlots: number;

  @Column({
    type: 'enum',
    enum: FloorStatus,
    default: FloorStatus.ACTIVE,
  })
  status: FloorStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => ParkingMapEntity, (parking) => parking.floors, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'parking_map_id' })
  parkingMap: ParkingMapEntity;

  @OneToMany(() => SlotEntity, (slot) => slot.floor, {
    eager: true,
    cascade: true,
  })
  slots: SlotEntity[];
}
