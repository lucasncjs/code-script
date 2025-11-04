import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ManufacturerService } from '../../services/manufacturer';
import { Manufacturer } from '../../models/manufacturer.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manufacturer-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manufacturer-detail.html',
  styleUrls: ['./manufacturer-detail.css']
})
export class ManufacturerDetailComponent implements OnInit {
  manufacturer: Manufacturer | null = null;

  constructor(
    private route: ActivatedRoute,
    private manufacturerService: ManufacturerService,
    private router: Router
  ) {}
  volver(): void {
  this.router.navigate(['/']);  
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.manufacturerService.getManufacturers().subscribe({
      next: (data) => {
        this.manufacturer = data.find(m => m.id === id) || null;
      },
      error: (err) => console.error('Error al obtener fabricante', err)
    });
  }
}