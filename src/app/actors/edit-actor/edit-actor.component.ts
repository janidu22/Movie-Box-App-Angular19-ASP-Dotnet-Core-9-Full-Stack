import { Component, Input, numberAttribute } from '@angular/core';
import { ActorCreationDTO, ActorDTO } from '../actors.model';
import { ActorsFormComponent } from '../actors-form/actors-form.component';

@Component({
  selector: 'app-edit-actor',
  imports: [ActorsFormComponent],
  templateUrl: './edit-actor.component.html',
  styleUrl: './edit-actor.component.css',
})
export class EditActorComponent {
  @Input({ transform: numberAttribute }) id!: number;

  model: ActorDTO = {
    id: 10,
    name: 'Lamiya',
    dateOfBirth: new Date('08-15-2014'),
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/250px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg',
  };

  saveChange(actor: ActorCreationDTO) {
    console.log('edditing actor', actor);
  }
}
