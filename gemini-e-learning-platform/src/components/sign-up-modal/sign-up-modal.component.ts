import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { User } from '../../models/user.model';

// Custom validator to check if passwords match
function passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (password?.value !== confirmPassword?.value) {
    return { passwordsMismatch: true };
  }
  
  return null;
}

@Component({
  selector: 'app-sign-up-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpModalComponent {
  closeModal = output<void>();
  accountCreated = output<User>();
  
  signUpForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.signUpForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    }, { validators: passwordsMatchValidator });
  }

  get f() { return this.signUpForm.controls; }

  onSubmit(): void {
    if (this.signUpForm.valid) {
      const { fullName, email, password } = this.signUpForm.value;
      this.accountCreated.emit({ fullName, email, password });
    }
  }

  onClose(): void {
    this.closeModal.emit();
  }
}
