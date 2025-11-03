import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ParkingMapEntity } from '../../domain/entities/parking-map.entity';
import { IParkingRepository } from '../../domain/repositories/parking.repository.interface';

@Injectable()
export class ParkingRepository implements IParkingRepository {
  constructor(
    @InjectRepository(ParkingMapEntity)
    private readonly repository: Repository<ParkingMapEntity>,
  ) {}

  async findAll(): Promise<ParkingMapEntity[]> {
    return await this.repository.find();
  }

  async findAllWithFloors(): Promise<ParkingMapEntity[]> {
    return await this.repository.find({
      relations: ['floors'],
      order: {
        createdAt: 'DESC',
        floors: {
          floorNumber: 'ASC',
        },
      },
    });
  }

  async findById(id: string): Promise<ParkingMapEntity | null> {
    const parking = await this.repository.findOne({ where: { id } });
    return parking || null;
  }

  async findWithFloors(id: string): Promise<ParkingMapEntity | null> {
    const parking = await this.repository.findOne({
      where: { id },
      relations: ['floors', 'floors.slots'],
      order: {
        floors: {
          floorNumber: 'ASC',
          slots: {
            slotNumber: 'ASC',
          },
        },
      },
    });
    return parking || null;
  }

  async create(parking: Partial<ParkingMapEntity>): Promise<ParkingMapEntity> {
    const newParking = this.repository.create(parking);
    return await this.repository.save(newParking);
  }

  async update(
    id: string,
    parking: Partial<ParkingMapEntity>,
  ): Promise<ParkingMapEntity> {
    const existingParking = await this.findById(id);
    if (!existingParking) {
      throw new NotFoundException(`Parking map with ID ${id} not found`);
    }

    await this.repository.update(id, parking);
    const updated = await this.findById(id);
    return updated!;
  }

  async delete(id: string): Promise<boolean> {
    const parking = await this.findById(id);
    if (!parking) {
      throw new NotFoundException(`Parking map with ID ${id} not found`);
    }

    await this.repository.delete(id);
    return true;
  }
}
