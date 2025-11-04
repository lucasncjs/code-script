import { Routes } from '@angular/router';
import { ManufacturerListComponent } from './components/manufacturer-list/manufacturer-list';
import { ManufacturerDetailComponent } from './components/manufacturer-detail/manufacturer-detail';

export const routes: Routes = [
  { path: '', component: ManufacturerListComponent },
  { path: 'manufacturer/:id', component: ManufacturerDetailComponent } 
];