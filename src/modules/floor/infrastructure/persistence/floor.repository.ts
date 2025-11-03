import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FloorEntity } from '../../domain/entities/floor.entity';
import { IFloorRepository } from '../../domain/repositories/floor.repository.interface';

@Injectable()
export class FloorRepository implements IFloorRepository {
  constructor(
    @InjectRepository(FloorEntity)
    private readonly repository: Repository<FloorEntity>,
  ) {}

  async findById(id: string): Promise<FloorEntity | null> {
    const floor = await this.repository.findOne({ where: { id } });
    return floor || null;
  }

  async findByParkingMapId(parkingMapId: string): Promise<FloorEntity[]> {
    return await this.repository.find({
      where: { parkingMapId },
      order: { floorNumber: 'ASC' },
    });
  }

  async findWithSlots(id: string): Promise<FloorEntity | null> {
    const floor = await this.repository.findOne({
      where: { id },
      relations: ['slots'],
      order: {
        slots: {
          slotNumber: 'ASC',
        },
      },
    });
    return floor || null;
  }

  async create(floor: Partial<FloorEntity>): Promise<FloorEntity> {
    const newFloor = this.repository.create(floor);
    return await this.repository.save(newFloor);
  }

  async update(id: string, floor: Partial<FloorEntity>): Promise<FloorEntity> {
    const existingFloor = await this.findById(id);
    if (!existingFloor) {
      throw new NotFoundException(`Floor with ID ${id} not found`);
    }

    await this.repository.update(id, floor);
    const updated = await this.findById(id);
    return updated!;
  }

  async delete(id: string): Promise<boolean> {
    const floor = await this.findById(id);
    if (!floor) {
      throw new NotFoundException(`Floor with ID ${id} not found`);
    }

    await this.repository.delete(id);
    return true;
  }
}
