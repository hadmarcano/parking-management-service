import { Injectable, Inject } from '@nestjs/common';
import { IParkingRepository } from '../../domain/repositories/parking.repository.interface';
import { CreateParkingMapDto, UpdateParkingMapDto } from '../dto/parking.dto';
import { ParkingMapEntity } from '../../domain/entities/parking-map.entity';

@Injectable()
export class ParkingManagementService {
  constructor(
    @Inject('IParkingRepository')
    private readonly parkingRepository: IParkingRepository,
  ) {}

  async findAll(): Promise<ParkingMapEntity[]> {
    return await this.parkingRepository.findAll();
  }

  async findAllWithFloors(): Promise<ParkingMapEntity[]> {
    return await this.parkingRepository.findAllWithFloors();
  }

  // If minify is true, return only a subset of fields; otherwise full entity
  async findById(
    id: string,
    minify?: string,
  ): Promise<
    | ParkingMapEntity
    | Pick<
        ParkingMapEntity,
        'id' | 'name' | 'address' | 'totalFloors' | 'totalSlots' | 'status'
      >
  > {
    const parking = await this.parkingRepository.findWithFloors(id);
    if (!parking) {
      throw new Error(`Parking map with ID ${id} not found`);
    }
    if (minify === 'true') {
      return {
        id: parking.id,
        name: parking.name,
        address: parking.address,
        totalFloors: parking.totalFloors,
        totalSlots: parking.totalSlots,
        status: parking.status,
      };
    }
    return parking;
  }

  async create(dto: CreateParkingMapDto): Promise<ParkingMapEntity> {
    return await this.parkingRepository.create(dto);
  }

  async update(
    id: string,
    dto: UpdateParkingMapDto,
  ): Promise<ParkingMapEntity> {
    return await this.parkingRepository.update(id, dto);
  }

  async delete(id: string): Promise<boolean> {
    return await this.parkingRepository.delete(id);
  }
}
