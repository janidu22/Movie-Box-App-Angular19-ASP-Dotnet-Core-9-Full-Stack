import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-generic-lists',
  imports: [],
  templateUrl: './generic-lists.component.html',
  styleUrl: './generic-lists.component.css',
})
export class GenericListsComponent {
  @Input({ required: true })
  elements!: any;
}
