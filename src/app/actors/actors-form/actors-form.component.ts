import {
  Component,
  EventEmitter,
  inject,
  input,
  Input,
  OnInit,
  Output,
  output,
} from '@angular/core';
import { ActorCreationDTO, ActorDTO } from '../actors.model';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { dateCannotBeInTheFuture } from '../../shared/functions/DateValidation';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { firstLetterShouldBeUppsercase } from '../../shared/functions/validations';
import { InputImgComponent } from '../../shared/components/input-img/input-img.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import moment from 'moment';

@Component({
  selector: 'app-actors-form',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    InputImgComponent,
    MatDatepickerModule,
  ],
  templateUrl: './actors-form.component.html',
  styleUrl: './actors-form.component.css',
})
export class ActorsFormComponent implements OnInit {
  @Input()
  model?: ActorDTO;

  @Output()
  postForm = new EventEmitter<ActorCreationDTO>();

  private fb = inject(FormBuilder);

  ngOnInit(): void {
    if (this.model !== undefined) {
      this.form.patchValue(this.model);
    }
  }

  form = this.fb.group({
    name: [
      '',
      { validators: [Validators.required, firstLetterShouldBeUppsercase()] },
    ],
    dateOfBirth: new FormControl<null | Date>(null, {
      validators: [dateCannotBeInTheFuture()],
    }),
    image: new FormControl<File | string | null>(null),
  });

  displayValidationForName() {
    let field = this.form.controls.name;

    if (field.hasError('required')) {
      return 'Actor name is required';
    }

    if (field.hasError('firstLetterShouldBeUppsercase')) {
      return field.getError('firstLetterShouldBeUppsercase').message;
    }
    return '';
  }

  @Input()
  imageUrl?: string;

  displayValidationForDob() {
    let field = this.form.controls.dateOfBirth;

    if (field.hasError('dateCannotBeInTheFuture')) {
      return field.getError('dateCannotBeInTheFuture').message;
    }
    return '';
  }

  saveChanges() {
    let actor = this.form.value as ActorCreationDTO;

    actor.dateOfBirth = moment(actor.dateOfBirth).toDate();

    if (typeof actor.image === 'string') {
      actor.image = undefined;
    }

    this.postForm.emit(actor);
  }

  handleFileSelection(file: File) {
    this.form.controls.image.setValue(file);
  }
}
