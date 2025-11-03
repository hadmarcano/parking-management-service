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
import { SlotManagementService } from '../../application/use-cases/slot-management.service';
import { CreateSlotDto, UpdateSlotDto } from '../../application/dto/slot.dto';

@Controller('api/v2/parking-management/:parkingId/floors/:floorId/slots')
export class FloorSlotController {
  constructor(private readonly slotManagementService: SlotManagementService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getSlotsByFloor(@Param('floorId') floorId: string) {
    const slots = await this.slotManagementService.findByFloorId(floorId);
    return {
      success: true,
      data: slots,
      message: 'Slots retrieved successfully',
    };
  }

  @Get(':slotId')
  @HttpCode(HttpStatus.OK)
  async getSlotById(@Param('slotId') slotId: string) {
    const slot = await this.slotManagementService.findById(slotId);
    return {
      success: true,
      data: slot,
      message: 'Slot retrieved successfully',
    };
  }


  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSlot(
    @Param('parkingId') parkingId: string,
    @Param('floorId') floorId: string,
    @Body() createDto: CreateSlotDto,
  ) {
    const slotData = {
      ...createDto,
      parkingMapId: parkingId,
      floorId: floorId,
    };
    // console.log(slotData);
    const slot = await this.slotManagementService.create(slotData);
    return {
      success: true,
      data: slot,
      message: 'Slot created successfully',
    };
  }

  @Put(':slotId')
  @HttpCode(HttpStatus.OK)
  async updateSlot(
    @Param('slotId') slotId: string,
    @Body() updateDto: UpdateSlotDto,
  ) {
    const slot = await this.slotManagementService.update(slotId, updateDto);
    return {
      success: true,
      data: slot,
      message: 'Slot updated successfully',
    };
  }

  @Delete(':slotId')
  @HttpCode(HttpStatus.OK)
  async deleteSlot(@Param('slotId') slotId: string) {
    await this.slotManagementService.delete(slotId);
    return {
      success: true,
      message: 'Slot deleted successfully',
    };
  }
}
