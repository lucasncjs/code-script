import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManufacturerService } from '../../services/manufacturer';
import { Manufacturer } from '../../models/manufacturer.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-manufacturer-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './manufacturer-list.html',
  styleUrls: ['./manufacturer-list.css']
})
export class ManufacturerListComponent implements OnInit {
  manufacturers: Manufacturer[] = [];

  constructor(private manufacturerService: ManufacturerService) {}

ngOnInit(): void {
  this.manufacturerService.getManufacturers().subscribe({
    next: (data) => {
      console.log('Datos recibidos:', data);
      this.manufacturers = data;
    },
    error: (err) => console.error('Error al obtener fabricantes:', err)
  });
}
}