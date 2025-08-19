import { Component, Input, input, numberAttribute } from '@angular/core';
import { GenreCreationDto, GenreDTO } from '../genres.models';
import { GenresFormComponent } from "../genres-form/genres-form.component";

@Component({
  selector: 'app-edit-genre',
  imports: [GenresFormComponent],
  templateUrl: './edit-genre.component.html',
  styleUrl: './edit-genre.component.css',
})
export class EditGenreComponent {
  @Input({ transform: numberAttribute })
  id!: number;

  model: GenreDTO = { id: 1, name: 'Action' };

  saveChanges(genre: GenreCreationDto) {
    console.log('edditing genre', genre);
  }
}
