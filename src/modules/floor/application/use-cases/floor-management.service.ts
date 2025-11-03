import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IFloorRepository } from '../../domain/repositories/floor.repository.interface';
import { CreateFloorDto, UpdateFloorDto } from '../dto/floor.dto';
import { FloorEntity } from '../../domain/entities/floor.entity';

@Injectable()
export class FloorManagementService {
  constructor(
    @Inject('IFloorRepository')
    private readonly floorRepository: IFloorRepository,
  ) {}

  async findById(id: string): Promise<FloorEntity> {
    const floor = await this.floorRepository.findById(id);
    if (!floor) {
      throw new NotFoundException(`Floor with ID ${id} not found`);
    }
    return floor;
  }

  async findWithSlots(id: string): Promise<FloorEntity> {
    const floor = await this.floorRepository.findWithSlots(id);
    if (!floor) {
      throw new NotFoundException(`Floor with ID ${id} not found`);
    }
    return floor;
  }

  async findByParkingMapId(parkingMapId: string): Promise<FloorEntity[]> {
    return await this.floorRepository.findByParkingMapId(parkingMapId);
  }

  async create(
    parkingMapId: string,
    dto: CreateFloorDto,
  ): Promise<FloorEntity> {
    return await this.floorRepository.create({
      ...dto,
      parkingMapId,
    });
  }

  async update(id: string, dto: UpdateFloorDto): Promise<FloorEntity> {
    return await this.floorRepository.update(id, dto);
  }

  async delete(id: string): Promise<boolean> {
    return await this.floorRepository.delete(id);
  }
}
