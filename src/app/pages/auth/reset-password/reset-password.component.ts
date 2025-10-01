import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TranslationService } from '../../../core/services/translation.service';
import { validateOtpStr, validatePasswordStr } from '../../../shared/validators';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private translate = inject(TranslateService);
  private auth = inject(AuthService);
  public i18n = inject(TranslationService);

  phone = '';
  otp = '';
  newPassword = '';
  confirmPassword = '';

  showNew = false;
  showConfirm = false;

  errorMap: { [key: string]: string } = {};
  toastMessage: string | null = null;

  toggleShowNew() { this.showNew = !this.showNew };
  toggleShowConfirm() { this.showConfirm = !this.showConfirm }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.phone = params.get('phone') ?? '';
    });
  }

  onSubmit() {
    this.errorMap = {};

    // ✅ OTP
    if (!validateOtpStr(this.otp)) {
      this.errorMap['otp'] = this.translate.instant('errors.invalid.otp');
      return;
    }

    // ✅ Password complexity
    if (!validatePasswordStr(this.newPassword)) {
      this.errorMap['newPassword'] = this.translate.instant('errors.password.weak');
      return;
    }

    // ✅ Confirm password match
    if (this.newPassword !== this.confirmPassword) {
      this.errorMap['confirmPassword'] = this.translate.instant('errors.password.mismatch');
      return;
    }

    // Надсилаємо на бекенд
    this.auth.resetPassword({
      phone: this.phone, // з query params
      otp: this.otp,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.toastMessage = this.translate.instant('resetPassword.success');
        setTimeout(() => {
          this.router.navigate([`/${this.i18n.currentLanguage}/auth/login`]);
        }, 4000);
      },
      error: (err) => {
        console.error('Reset password error', err);
        this.errorMap = err?.error?.errors ?? {};
        this.toastMessage = this.translate.instant('resetPassword.error');
      }
    });
  }
}
