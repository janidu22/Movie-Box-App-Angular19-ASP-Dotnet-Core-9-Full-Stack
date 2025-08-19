import { Component, inject, Inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { GenreCreationDto } from '../genres.models';
import { GenresFormComponent } from "../genres-form/genres-form.component";

@Component({
  selector: 'app-create-genre',
  imports: [RouterModule, GenresFormComponent],
  templateUrl: './create-genre.component.html',
  styleUrl: './create-genre.component.css',
})
export class CreateGenreComponent {
  router = inject(Router);

  saveChanges(genre: GenreCreationDto) {
    console.log(genre);
    this.router.navigate(['genres']);
  }
}
