import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { firstLetterShouldBeUppsercase } from '../../shared/functions/validations';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { GenreCreationDto, GenreDTO } from '../genres.models';

@Component({
  selector: 'app-genres-form',
  imports: [
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './genres-form.component.html',
  styleUrl: './genres-form.component.css',
})
export class GenresFormComponent implements OnInit {
  router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: [
      '',
      { validators: [Validators.required, firstLetterShouldBeUppsercase()] },
    ],
  });

  @Input()
  model?: GenreDTO;

  @Output()
  postForm = new EventEmitter<GenreCreationDto>();

  ngOnInit(): void {
    if (this.model !== undefined) {
      this.form.patchValue(this.model);
    }
  }

  displayValidationErrorForName(): string {
    let field = this.form.controls.name;

    if (field.hasError('required')) {
      return 'The name field is required!';
    }

    if (field.hasError('firstLetterShouldBeUppsercase')) {
      return field.getError('firstLetterShouldBeUppsercase').message;
    }

    return '';
  }

  saveChanges() {
    const genre = this.form.value as GenreCreationDto;
    this.postForm.emit(genre);
  }
}
