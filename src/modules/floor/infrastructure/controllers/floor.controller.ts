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
} from '@nestjs/common';
import { FloorManagementService } from '../../application/use-cases/floor-management.service';
import { CreateFloorDto, UpdateFloorDto } from '../../application/dto/floor.dto';

@Controller('api/v2/parking-management/:parkingId/floors')
export class FloorController {
  constructor(private readonly floorManagementService: FloorManagementService) {}

  @Get(':floorId')
  @HttpCode(HttpStatus.OK)
  async getFloorById(@Param('floorId') floorId: string) {
    const floor = await this.floorManagementService.findWithSlots(floorId);
    return {
      success: true,
      data: floor,
      message: 'Floor retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createFloor(
    @Param('parkingId') parkingId: string,
    @Body() createDto: CreateFloorDto,
  ) {
    const floor = await this.floorManagementService.create(parkingId, createDto);
    return {
      success: true,
      data: floor,
      message: 'Floor created successfully',
    };
  }

  @Put(':floorId')
  @HttpCode(HttpStatus.OK)
  async updateFloor(
    @Param('floorId') floorId: string,
    @Body() updateDto: UpdateFloorDto,
  ) {
    const floor = await this.floorManagementService.update(floorId, updateDto);
    return {
      success: true,
      data: floor,
      message: 'Floor updated successfully',
    };
  }

  @Delete(':floorId')
  @HttpCode(HttpStatus.OK)
  async deleteFloor(@Param('floorId') floorId: string) {
    await this.floorManagementService.delete(floorId);
    return {
      success: true,
      message: 'Floor deleted successfully',
    };
  }
}
