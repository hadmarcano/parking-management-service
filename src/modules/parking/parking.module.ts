import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParkingMapEntity } from './domain/entities/parking-map.entity';
import { ParkingRepository } from './infrastructure/persistence/parking.repository';
import { ParkingManagementService } from './application/use-cases/parking-management.service';
import { ParkingController } from './infrastructure/controllers/parking.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ParkingMapEntity])],
  controllers: [ParkingController],
  providers: [
    ParkingManagementService,
    {
      provide: 'IParkingRepository',
      useClass: ParkingRepository,
    },
  ],
  exports: [ParkingManagementService],
})
export class ParkingModule {}
