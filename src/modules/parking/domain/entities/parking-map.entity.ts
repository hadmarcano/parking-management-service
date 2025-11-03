import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { FloorEntity } from '../../../floor/domain/entities/floor.entity';
import { SlotEntity } from '../../../slot/domain/entities/slot.entity';

export enum ParkingMapStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  MAINTENANCE = 'MAINTENANCE',
}

@Entity('parking_maps')
export class ParkingMapEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 500 })
  address: string;

  @Column({ type: 'integer', name: 'total_floors' })
  totalFloors: number;

  @Column({ type: 'integer', name: 'total_slots' })
  totalSlots: number;

  @Column({
    type: 'enum',
    enum: ParkingMapStatus,
    default: ParkingMapStatus.ACTIVE,
  })
  status: ParkingMapStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => FloorEntity, (floor) => floor.parkingMap, {
    cascade: true,
  })
  floors: FloorEntity[];

  @OneToMany(() => SlotEntity, (slot) => slot.parkingMap)
  slots: SlotEntity[];
}
