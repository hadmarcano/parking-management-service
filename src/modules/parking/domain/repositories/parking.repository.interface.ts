import { ParkingMapEntity } from '../entities/parking-map.entity';

export interface IParkingRepository {
  findAll(): Promise<ParkingMapEntity[]>;
  findById(id: string): Promise<ParkingMapEntity | null>;
  create(parking: Partial<ParkingMapEntity>): Promise<ParkingMapEntity>;
  update(id: string, parking: Partial<ParkingMapEntity>): Promise<ParkingMapEntity>;
  delete(id: string): Promise<boolean>;
  findWithFloors(id: string): Promise<ParkingMapEntity | null>;
  findAllWithFloors(): Promise<ParkingMapEntity[]>;
}
