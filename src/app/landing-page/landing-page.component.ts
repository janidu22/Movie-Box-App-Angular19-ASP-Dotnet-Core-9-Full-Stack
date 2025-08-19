import { Component } from '@angular/core';
import { MoviesListComponent } from '../movies/movies-list/movies-list.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-landing-page',
  imports: [MoviesListComponent, MatButtonModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {
  upcomIngMovies!: any;
  moviesInTheate!: any;

  theater: string = 'Movie Theaters';
  upcoming: string = 'Up Coming Movies';

  constructor() {
    setTimeout(() => {
      this.upcomIngMovies = [
        {
          title: 'Inside Out 2',
          ReleaseDate: new Date('2024-08-22'),
          price: 89,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Inside_Out_2_poster.jpg/250px-Inside_Out_2_poster.jpg',
        },
        {
          title: 'Deadpool & Wolverine',
          ReleaseDate: new Date('2024-07-26'),
          price: 120,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/250px-Deadpool_%26_Wolverine_poster.jpg',
        },
        {
          title: 'Despicable Me 4',
          ReleaseDate: new Date('2024-07-03'),
          price: 100,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Despicable_Me_4_Theatrical_Release_Poster.jpeg/250px-Despicable_Me_4_Theatrical_Release_Poster.jpeg',
        },
        {
          title: 'Moana 2',
          ReleaseDate: new Date('2024-11-27'),
          price: 95,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/7/73/Moana_2_poster.jpg/250px-Moana_2_poster.jpg',
        },
      ];

      this.moviesInTheate = [
        {
          title: 'Inside Out 2',
          ReleaseDate: new Date('2024-08-22'),
          price: 89,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Inside_Out_2_poster.jpg/250px-Inside_Out_2_poster.jpg',
        },
        {
          title: 'Oppenheimer',
          ReleaseDate: new Date('2023-07-21'),
          price: 110,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/250px-Oppenheimer_%28film%29.jpg',
        },
        {
          title: 'Barbie',
          ReleaseDate: new Date('2023-07-21'),
          price: 99,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Barbie_2023_poster.jpg/250px-Barbie_2023_poster.jpg',
        },
        {
          title: 'Spider-Man: Across the Spider-Verse',
          ReleaseDate: new Date('2023-06-02'),
          price: 105,
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png/250px-Spider-Man_Into_the_Spider-Verse_poster.png',
        },
      ];
    }, 1500);
  }
}
