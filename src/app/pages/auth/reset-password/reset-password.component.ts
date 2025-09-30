import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TranslationService } from '../../../core/services/translation.service';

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
  toastMessage: string | null = null;

  showNew = false;
  showConfirm = false;

  toggleShowNew() { this.showNew = !this.showNew };
  toggleShowConfirm() { this.showConfirm = !this.showConfirm }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.phone = params.get('phone') ?? '';
    });
  }

  onSubmit() {
    if (!this.phone || !this.otp || !this.newPassword || !this.confirmPassword) {
      this.toastMessage = this.translate.instant('resetPassword.errorRequired');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.toastMessage = this.translate.instant('resetPassword.mismatch');
      return;
    }

    this.auth.resetPassword({
      phone: this.phone,
      otp: this.otp,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.toastMessage = this.translate.instant('resetPassword.success');
        // невелика пауза, потім редірект на логін
        setTimeout(() => {
          this.router.navigate([`/${this.i18n.currentLanguage}/auth/login`]);
        }, 1500);
      },
      error: (err) => {
        console.error('Reset password error', err);
        this.toastMessage = this.translate.instant('resetPassword.error');
      }
    });
  }

}
