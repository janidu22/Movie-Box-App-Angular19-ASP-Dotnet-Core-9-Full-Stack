import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-rating',
  imports: [MatIcon, CommonModule],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.css',
})
export class RatingComponent {
  @Input({ required: true, transform: (value: number) => Array(value).fill(0) })
  maxRaiting!: any[];

  @Input()
  selectedRating = 0;
  clickedRaiting = 0;

  @Output()
  finalRating = new EventEmitter<number>();

  handleMouseEnter(index: number) {
    this.selectedRating = index + 1;
  }

  handleMouseLeave() {
    this.selectedRating = 0;
    this.selectedRating = this.clickedRaiting;
  }

  handleClick() {
    this.clickedRaiting = this.selectedRating;
    this.finalRating.emit(this.selectedRating);
  }
}
