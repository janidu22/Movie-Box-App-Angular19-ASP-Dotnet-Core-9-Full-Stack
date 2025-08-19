import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function firstLetterShouldBeUppsercase(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = <string>control.value;

    if (!value) return null;
    if (value.length === 0) return null;

    const firstLtter = value[0];

    if (firstLtter !== firstLtter.toUpperCase()) {
      return {
        firstLetterShouldBeUppsercase: {
          message: 'The first letter should be uppercase',
        },
      };
    }

    return null;
  };
}

