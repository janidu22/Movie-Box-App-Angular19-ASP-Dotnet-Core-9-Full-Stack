import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-index-genres',
  imports: [RouterLink, MatButton, MatIcon],
  templateUrl: './index-genres.component.html',
  styleUrl: './index-genres.component.css',
})
export class IndexGenresComponent {}
