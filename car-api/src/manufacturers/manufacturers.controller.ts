import { Controller, Get } from '@nestjs/common';
import { ManufacturersService } from './manufacturers.service';
import { ManufacturerDto } from './dto/manufacturer.dto';

@Controller('manufacturers')
export class ManufacturersController {
  constructor(private readonly service: ManufacturersService) {}

  @Get()
  async getAll(): Promise<ManufacturerDto[]> {
    return this.service.getManufacturers();
  }
}