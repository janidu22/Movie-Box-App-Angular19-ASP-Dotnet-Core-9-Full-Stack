import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { GenericListsComponent } from '../../shared/components/generic-lists/generic-lists.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RatingComponent } from '../../shared/components/rating/rating.component';

@Component({
  selector: 'app-movies-list',
  imports: [
    CommonModule,
    GenericListsComponent,
    MatButtonModule,
    MatIconModule,
    RatingComponent,
  ],
  templateUrl: './movies-list.component.html',
  styleUrl: './movies-list.component.css',
})
export class MoviesListComponent {
  @Input({ required: true })
  movies!: any[];

  @Input()
  section!: string;

  finalRating!: number;
  addNewMovie() {
    this.movies.push({
      title: 'Inside Out 2',
      ReleaseDate: new Date('2024-08-22'),
      price: 89,
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Inside_Out_2_poster.jpg/250px-Inside_Out_2_poster.jpg',
    });
  }

  removeMovie(index: number) {
    this.movies.splice(index, 1);
  }

  showRaiting(rating: number) {
    this.finalRating = rating;
    console.log(this.finalRating);
  }
}
