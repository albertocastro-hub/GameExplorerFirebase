
import { Directive, Input, forwardRef } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
} from '@angular/forms'

@Directive({
  selector: '[appMinLength]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MinLengthValidatorDirective),
      multi: true,
    },
  ],
  standalone: false,
})
export class MinLengthValidatorDirective implements Validator {

  @Input() appMinLength = 4

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value || ''

        if (value.length === 0) {
          return null
        }

    if (value.length === 0) {
      return null
    }

    if (value.length < this.appMinLength) {
      return {
        minLengthCustom: {
          requiredLength: this.appMinLength,
          actualLength: value.length,
        },
      }
    }

    return null
  }
}
