import { SlotEntity, SlotStatus } from '../entities/slot.entity';

export interface ISlotRepository {
  findAll(): Promise<SlotEntity[]>;
  findById(id: string): Promise<SlotEntity | null>;
  findByParkingMapId(parkingMapId: string): Promise<SlotEntity[]>;
  findByFloorId(floorId: string): Promise<SlotEntity[]>;
  create(slot: Partial<SlotEntity>): Promise<SlotEntity>;
  update(id: string, slot: Partial<SlotEntity>): Promise<SlotEntity>;
  delete(id: string): Promise<boolean>;
  bulkCreate(slots: Partial<SlotEntity>[]): Promise<SlotEntity[]>;
  updateStatus(id: string, status: SlotStatus): Promise<SlotEntity>;
  getStatistics(parkingMapId: string): Promise<any>;
}
