import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  output,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { TheaterCreationDTO, TheaterDTO } from '../theaters.models';
import { MapComponent } from '../../shared/components/map/map.component';
import { Coordinate } from '../../shared/components/map/cordinate.model';

@Component({
  selector: 'app-theaters-form',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    RouterLink,
    MapComponent,
  ],
  templateUrl: './theaters-form.component.html',
  styleUrl: './theaters-form.component.css',
})
export class TheatersFormComponent implements OnInit {
  ngOnInit(): void {
    if (this.model !== undefined) {
      this.form.patchValue(this.model);
      const coordinate: Coordinate = {
        latitude: this.model.latitude,
        longitude: this.model.longitude,
      };
      this.form.controls.coordinate.setValue(coordinate);
      this.initialCoordinate.push(coordinate);
    }
  }

  @Input()
  model!: TheaterDTO;

  initialCoordinate: Coordinate[] = [];

  @Output()
  postForm = new EventEmitter<TheaterCreationDTO>();

  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', { validators: [Validators.required] }],
    coordinate: new FormControl<Coordinate | null>(null, {
      validators: [Validators.required],
    }),
  });

  displayValidationForName() {
    let field = this.form.controls.name;

    if (field.hasError('required')) {
      return 'Theater Name is required';
    }

    return ' ';
  }

  saveChanges() {
    var theater = this.form.value as TheaterCreationDTO;

    theater.latitude = this.form.controls.coordinate.value?.latitude as number;
    theater.longitude = this.form.controls.coordinate.value
      ?.longitude as number;

    this.postForm.emit(theater);
  }

  handleCoordinateSelection(coordinate: Coordinate) {
    this.form.controls.coordinate.setValue(coordinate);
  }
}
