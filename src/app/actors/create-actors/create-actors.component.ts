import { Component, inject } from '@angular/core';

import { Router } from '@angular/router';
import { ActorCreationDTO, ActorDTO } from '../actors.model';
import { ActorsFormComponent } from '../actors-form/actors-form.component';

@Component({
  selector: 'app-create-actors',
  imports: [ActorsFormComponent],
  templateUrl: './create-actors.component.html',
  styleUrl: './create-actors.component.css',
})
export class CreateActorsComponent {
  router = inject(Router);

  saveChange(actor: ActorCreationDTO) {
    console.log(actor);
    this.router.navigate(['/actors']);
  }
}
