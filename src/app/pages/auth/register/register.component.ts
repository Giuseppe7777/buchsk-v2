import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TranslationService } from '../../../core/services/translation.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-register',
  imports: [FormsModule, TranslatePipe, NgClass],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private i18n = inject(TranslationService);
  private translate = inject(TranslateService);

  private rxUpper = /[A-Z]/;
  private rxLower = /[a-z]/;
  private rxDigit = /\d/;
  private rxSpecial = /[^\p{L}\p{N}]/u;

  hasLength8(p: string) { return (p ?? '').length >= 8; }
  hasUpper(p: string)   { return this.rxUpper.test(p ?? ''); }
  hasLower(p: string)   { return this.rxLower.test(p ?? ''); }
  hasDigit(p: string)   { return this.rxDigit.test(p ?? ''); }
  hasSpecial(p: string) { return this.rxSpecial.test(p ?? ''); }
  allOk(p: string) {
    return this.hasLength8(p) &&
          this.hasUpper(p) &&
          this.hasLower(p) &&
          this.hasDigit(p) &&
          this.hasSpecial(p);
  }

  step: 'form' | 'otp' = 'form';

  user = {
    firstName: '',
    lastName: '',
    phone: '',
    password: ''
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
    this.errorMap = {}; // очищаємо попередні помилки

    // Перевірки перед запитом
    if (!this.user.firstName) {
      this.errorMap = { firstName: this.translate.instant('errors.required.firstName') };
      return;
    }
    if (!this.user.lastName) {
      this.errorMap = { lastName: this.translate.instant('errors.required.lastName') };
      return;
    }
    if (!this.user.phone) {
      this.errorMap = { phone: this.translate.instant('errors.required.phone') };
      return;
    }
    if (!this.user.password) {
      this.errorMap = { password: this.translate.instant('errors.required.password') };
      return;
    }
    if (this.user.password !== this.confirmPassword) {
      this.errorMap = { password: this.translate.instant('errors.password.mismatch') };
      return;
    }
    if (!this.allOk(this.user.password)) {
      this.errorMap = { password: this.translate.instant('errors.password.weak') };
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
    this.auth.verifyOtp({ phone: this.user.phone, code: this.enteredCode }).subscribe({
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
    }, 5000); // автоматично зникає через 5 сек
  }
}
