import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TranslationService } from '../../../core/services/translation.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { NgClass } from '@angular/common';
import { validatePhoneStr, validateNameStr, validatePasswordStr } from '../../../shared/validators';

@Component({
  selector: 'app-register',
  imports: [FormsModule, TranslatePipe, NgClass],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private i18n = inject(TranslationService);
  private translate = inject(TranslateService);


  step: 'form' | 'otp' = 'form';

  user = {
    firstName: '',
    lastName: '',
    phone: '',
    password: '',
    ico: ''
  };

  confirmPassword: string = '';   // нове поле для підтвердження пароля
  passwordVisible = false;        // прапорець для "ока"
  confirmPasswordVisible = false; // прапорець для "ока"

  enteredCode: string = '';

  toastMessage: string | null = null;   // повідомлення для тосту
  showToast = false;                    // прапорець показати/сховати
  errorMap: { [key: string]: string } = {};

  constructor(private auth: AuthService, private router: Router) {}

    onSubmit() {
    this.errorMap = {};

    if (!validateNameStr(this.user.firstName)) {
      this.errorMap = { firstName: this.translate.instant('errors.invalid.firstName') };
      return;
    }

    if (!validateNameStr(this.user.lastName)) {
      this.errorMap = { lastName: this.translate.instant('errors.invalid.lastName') };
      return;
    }

    if (!validatePhoneStr(this.user.phone)) {
      this.errorMap = { phone: this.translate.instant('errors.invalid.phone') };
      return;
    }

    if (!validatePasswordStr(this.user.password)) {
      this.errorMap = { password: this.translate.instant('errors.password.weak') };
      return;
    }

    if (this.user.password !== this.confirmPassword) {
      this.errorMap = { password: this.translate.instant('errors.password.mismatch') };
      return;
    }

    if (!/^\d{8}$/.test(this.user.ico)) {
      this.errorMap = { ico: this.translate.instant('errors.invalid.ico') };
      return;
    }

    // Якщо все ок – йдемо на бекенд
    this.auth.register(this.user).subscribe({
      next: () => {
        this.step = 'otp';
      },
      error: (err) => {
        // якщо бекенд повернув errors
        this.errorMap = err?.error?.errors ?? {};
        this.showToastMessage(this.translate.instant('register.error'));
      }
    });
  }


  onVerifyOtp() {
    this.auth.verifyOtp(this.user.phone, this.enteredCode, this.user.ico).subscribe({
      next: () => {
        this.showToastMessage(this.translate.instant('register.success'));
        setTimeout(() => this.router.navigate([`${this.i18n.currentLanguage}/auth/login`]), 1500);
      },
      error: (err) => {
        this.errorMap = err?.error?.errors ?? {};
        this.showToastMessage(this.translate.instant('register.invalidCode'));
      }
    });
  }

  onCancelOtp() {
    this.step = 'form';
    this.enteredCode = '';
  }

  // 👇 функція для показу Bootstrap-toast
  private showToastMessage(message: string) {
    this.toastMessage = message;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
      this.toastMessage = null;
    }, 5000); 
  }
}
