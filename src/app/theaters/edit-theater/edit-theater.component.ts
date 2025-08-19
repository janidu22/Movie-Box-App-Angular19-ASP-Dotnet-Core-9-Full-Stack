import { Component, inject, Input, numberAttribute } from '@angular/core';
import { TheatersFormComponent } from '../theaters-form/theaters-form.component';
import { TheaterCreationDTO, TheaterDTO } from '../theaters.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-theater',
  imports: [TheatersFormComponent],
  templateUrl: './edit-theater.component.html',
  styleUrl: './edit-theater.component.css',
})
export class EditTheaterComponent {
  @Input({ transform: numberAttribute }) id!: number;

  private router = inject(Router);

  model: TheaterDTO = {
    id: 1,
    name: 'KCC multiplex',
    latitude: 6.918299087422794,
    longitude: 79.85562801313696,
  };

  saveChanges(theater: TheaterCreationDTO) {
    console.log('editing theaters', theater);
    this.router.navigate(['/theaters']);
  }
}
