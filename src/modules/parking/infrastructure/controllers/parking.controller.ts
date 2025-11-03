import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ParkingManagementService } from '../../application/use-cases/parking-management.service';
import {
  CreateParkingMapDto,
  UpdateParkingMapDto,
} from '../../application/dto/parking.dto';

@Controller('api/v2/parking-management')
export class ParkingController {
  constructor(
    private readonly parkingManagementService: ParkingManagementService,
  ) {}

  @Get('all')
  @HttpCode(HttpStatus.OK)
  async getAllParkingMaps() {
    const parkings = await this.parkingManagementService.findAllWithFloors();
    return {
      success: true,
      data: parkings,
      message: 'Parking maps retrieved successfully',
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getParkingMapById(
    @Param('id') id: string,
    @Query('minify') minify?: string,
  ) {
    const parking = await this.parkingManagementService.findById(id, minify);

    return {
      success: true,
      data: parking,
      message: 'Parking map retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createParkingMap(@Body() createDto: CreateParkingMapDto) {
    const parking = await this.parkingManagementService.create(createDto);
    return {
      success: true,
      data: parking,
      message: 'Parking map created successfully',
    };
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async updateParkingMap(
    @Param('id') id: string,
    @Body() updateDto: UpdateParkingMapDto,
  ) {
    const parking = await this.parkingManagementService.update(id, updateDto);
    return {
      success: true,
      data: parking,
      message: 'Parking map updated successfully',
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteParkingMap(@Param('id') id: string) {
    await this.parkingManagementService.delete(id);
    return {
      success: true,
      message: 'Parking map deleted successfully',
    };
  }
}
