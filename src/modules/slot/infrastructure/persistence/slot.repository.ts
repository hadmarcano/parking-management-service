import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SlotEntity, SlotStatus } from '../../domain/entities/slot.entity';
import { ISlotRepository } from '../../domain/repositories/slot.repository.interface';

@Injectable()
export class SlotRepository implements ISlotRepository {
  constructor(
    @InjectRepository(SlotEntity)
    private readonly repository: Repository<SlotEntity>,
  ) {}

  async findAll(): Promise<SlotEntity[]> {
    return await this.repository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<SlotEntity | null> {
    const slot = await this.repository.findOne({ where: { id } });
    return slot || null;
  }

  async findByParkingMapId(parkingMapId: string): Promise<SlotEntity[]> {
    return await this.repository.find({
      where: { parkingMapId },
      order: { slotNumber: 'ASC' },
    });
  }

  async findByFloorId(floorId: string): Promise<SlotEntity[]> {
    return await this.repository.find({
      where: { floorId },
      order: { slotNumber: 'ASC' },
    });
  }

  async create(slot: Partial<SlotEntity>): Promise<SlotEntity> {
    const newSlot = this.repository.create(slot);
    return await this.repository.save(newSlot);
  }

  async bulkCreate(slots: Partial<SlotEntity>[]): Promise<SlotEntity[]> {
    const newSlots = this.repository.create(slots);
    return await this.repository.save(newSlots);
  }

  async update(id: string, slot: Partial<SlotEntity>): Promise<SlotEntity> {
    const existingSlot = await this.findById(id);
    if (!existingSlot) {
      throw new NotFoundException(`Slot with ID ${id} not found`);
    }

    await this.repository.update(id, slot);
    const updated = await this.findById(id);
    return updated!;
  }

  async updateStatus(id: string, status: SlotStatus): Promise<SlotEntity> {
    return await this.update(id, { status });
  }

  async delete(id: string): Promise<boolean> {
    const slot = await this.findById(id);
    if (!slot) {
      throw new NotFoundException(`Slot with ID ${id} not found`);
    }

    await this.repository.delete(id);
    return true;
  }

  async getStatistics(parkingMapId: string): Promise<any> {
    const slots = await this.findByParkingMapId(parkingMapId);

    const statistics = {
      parkingMapId,
      totalSlots: slots.length,
      available: 0,
      occupied: 0,
      reserved: 0,
      maintenance: 0,
      outOfService: 0,
      bySize: {
        small: 0,
        medium: 0,
        large: 0,
      },
      byType: {
        standard: 0,
        disabled: 0,
        electric: 0,
        motorcycle: 0,
      },
    };

    slots.forEach((slot) => {
      // Count by status
      switch (slot.status) {
        case SlotStatus.AVAILABLE:
          statistics.available++;
          break;
        case SlotStatus.OCCUPIED:
          statistics.occupied++;
          break;
        case SlotStatus.RESERVED:
          statistics.reserved++;
          break;
        case SlotStatus.MAINTENANCE:
          statistics.maintenance++;
          break;
        case SlotStatus.OUT_OF_SERVICE:
          statistics.outOfService++;
          break;
      }

      // Count by size
      switch (slot.size.toLowerCase()) {
        case 'small':
          statistics.bySize.small++;
          break;
        case 'medium':
          statistics.bySize.medium++;
          break;
        case 'large':
          statistics.bySize.large++;
          break;
      }

      // Count by type
      switch (slot.type.toLowerCase()) {
        case 'standard':
          statistics.byType.standard++;
          break;
        case 'disabled':
          statistics.byType.disabled++;
          break;
        case 'electric':
          statistics.byType.electric++;
          break;
        case 'motorcycle':
          statistics.byType.motorcycle++;
          break;
      }
    });

    return statistics;
  }
}
