import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FloorEntity } from './domain/entities/floor.entity';
import { FloorRepository } from './infrastructure/persistence/floor.repository';
import { FloorManagementService } from './application/use-cases/floor-management.service';
import { FloorController } from './infrastructure/controllers/floor.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FloorEntity])],
  controllers: [FloorController],
  providers: [
    FloorManagementService,
    {
      provide: 'IFloorRepository',
      useClass: FloorRepository,
    },
  ],
  exports: [FloorManagementService],
})
export class FloorModule {}
