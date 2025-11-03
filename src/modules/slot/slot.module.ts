import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SlotEntity } from './domain/entities/slot.entity';
import { SlotRepository } from './infrastructure/persistence/slot.repository';
import { SlotManagementService } from './application/use-cases/slot-management.service';
import { SlotController } from './infrastructure/controllers/slot.controller';
import { FloorSlotController } from './infrastructure/controllers/floor-slot.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SlotEntity])],
  controllers: [SlotController, FloorSlotController],
  providers: [
    SlotManagementService,
    {
      provide: 'ISlotRepository',
      useClass: SlotRepository,
    },
  ],
  exports: [SlotManagementService],
})
export class SlotModule {}
