import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ISlotRepository } from '../../domain/repositories/slot.repository.interface';
import {
  CreateSlotDto,
  UpdateSlotDto,
  UpdateSlotStatusDto,
  BulkCreateSlotDto,
} from '../dto/slot.dto';
import { SlotEntity } from '../../domain/entities/slot.entity';

@Injectable()
export class SlotManagementService {
  constructor(
    @Inject('ISlotRepository')
    private readonly slotRepository: ISlotRepository,
  ) {}

  async findAll(): Promise<SlotEntity[]> {
    return await this.slotRepository.findAll();
  }

  async findById(id: string): Promise<SlotEntity> {
    const slot = await this.slotRepository.findById(id);
    if (!slot) {
      throw new NotFoundException(`Slot with ID ${id} not found`);
    }
    return slot;
  }

  async findByParkingMapId(parkingMapId: string): Promise<SlotEntity[]> {
    return await this.slotRepository.findByParkingMapId(parkingMapId);
  }

  async findByFloorId(floorId: string): Promise<SlotEntity[]> {
    return await this.slotRepository.findByFloorId(floorId);
  }

  async create(dto: CreateSlotDto): Promise<SlotEntity> {
    return await this.slotRepository.create(dto);
  }

  async bulkCreate(dto: BulkCreateSlotDto): Promise<SlotEntity[]> {
    return await this.slotRepository.bulkCreate(dto.slots);
  }

  async update(id: string, dto: UpdateSlotDto): Promise<SlotEntity> {
    return await this.slotRepository.update(id, dto);
  }

  async updateStatus(
    id: string,
    dto: UpdateSlotStatusDto,
  ): Promise<SlotEntity> {
    return await this.slotRepository.updateStatus(id, dto.status);
  }

  async delete(id: string): Promise<boolean> {
    return await this.slotRepository.delete(id);
  }

  async getStatistics(parkingMapId: string): Promise<any> {
    return await this.slotRepository.getStatistics(parkingMapId);
  }
}
