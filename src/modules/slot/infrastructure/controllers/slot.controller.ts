import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SlotManagementService } from '../../application/use-cases/slot-management.service';
import {
  CreateSlotDto,
  UpdateSlotDto,
  UpdateSlotStatusDto,
  BulkCreateSlotDto,
} from '../../application/dto/slot.dto';

@Controller('api/v2/slots-assigned')
export class SlotController {
  constructor(private readonly slotManagementService: SlotManagementService) {}

  @Get('all')
  @HttpCode(HttpStatus.OK)
  async getAllSlots() {
    const slots = await this.slotManagementService.findAll();
    return {
      success: true,
      data: slots,
      message: 'Slots retrieved successfully',
    };
  }

  @Get('parking/:parkingId')
  @HttpCode(HttpStatus.OK)
  async getSlotsByParkingId(@Param('parkingId') parkingId: string) {
    const slots =
      await this.slotManagementService.findByParkingMapId(parkingId);
    return {
      success: true,
      data: slots,
      message: 'Slots retrieved successfully',
    };
  }

  @Get('statistics/:parkingId')
  @HttpCode(HttpStatus.OK)
  async getStatistics(@Param('parkingId') parkingId: string) {
    const statistics =
      await this.slotManagementService.getStatistics(parkingId);
    return {
      success: true,
      data: statistics,
      message: 'Statistics retrieved successfully',
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getSlotById(@Param('id') id: string) {
    const slot = await this.slotManagementService.findById(id);
    return {
      success: true,
      data: slot,
      message: 'Slot retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSlot(@Body() createDto: CreateSlotDto) {
    const slot = await this.slotManagementService.create(createDto);
    return {
      success: true,
      data: slot,
      message: 'Slot created successfully',
    };
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  async createBulkSlots(@Body() bulkDto: BulkCreateSlotDto) {
    const slots = await this.slotManagementService.bulkCreate(bulkDto);
    return {
      success: true,
      data: slots,
      message: `${slots.length} slots created successfully`,
    };
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async updateSlot(@Param('id') id: string, @Body() updateDto: UpdateSlotDto) {
    const slot = await this.slotManagementService.update(id, updateDto);
    return {
      success: true,
      data: slot,
      message: 'Slot updated successfully',
    };
  }

  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  async updateSlotStatus(
    @Param('id') id: string,
    @Body() statusDto: UpdateSlotStatusDto,
  ) {
    const slot = await this.slotManagementService.updateStatus(id, statusDto);
    return {
      success: true,
      data: slot,
      message: 'Slot status updated successfully',
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteSlot(@Param('id') id: string) {
    await this.slotManagementService.delete(id);
    return {
      success: true,
      message: 'Slot deleted successfully',
    };
  }
}
