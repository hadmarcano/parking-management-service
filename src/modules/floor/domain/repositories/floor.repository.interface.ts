import { FloorEntity } from '../entities/floor.entity';

export interface IFloorRepository {
  findById(id: string): Promise<FloorEntity | null>;
  findByParkingMapId(parkingMapId: string): Promise<FloorEntity[]>;
  create(floor: Partial<FloorEntity>): Promise<FloorEntity>;
  update(id: string, floor: Partial<FloorEntity>): Promise<FloorEntity>;
  delete(id: string): Promise<boolean>;
  findWithSlots(id: string): Promise<FloorEntity | null>;
}
