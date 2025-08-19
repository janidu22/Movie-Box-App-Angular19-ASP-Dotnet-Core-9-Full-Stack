import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateCannotBeInTheFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = new Date(control.value);
    const today = new Date();

    if (date > today) {
      return {
        dateCannotBeInTheFuture: {
          message: 'The Date cannot be in the future',
        },
      };
    }

    return null;
  };
}
