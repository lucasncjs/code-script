import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ManufacturerDto } from './dto/manufacturer.dto';

@Injectable()
export class ManufacturersService {
  constructor(private readonly httpService: HttpService) {}

  async getManufacturers(): Promise<ManufacturerDto[]> {
    const url = 'https://vpic.nhtsa.dot.gov/api/vehicles/getallmanufacturers?format=json';
    const response = await firstValueFrom(this.httpService.get(url));
    const results = response.data.Results;

    return results.map((m: any) => ({
      id: m.Mfr_ID,
      name: m.Mfr_Name,
      country: m.Country,
      vehicleTypes: m.VehicleTypes?.map((v: any) => v.Name) || [],
    }));
  }
}