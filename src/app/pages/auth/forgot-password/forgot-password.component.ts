import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../core/services/auth.service';
import { TranslationService } from '../../../core/services/translation.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private translate = inject(TranslateService);
  public i18n = inject(TranslationService);

  phone: string = '';
  toastMessage: string | null = null;

  onSubmit() {
    this.auth.forgotPassword(this.phone).subscribe({
      next: () => {
        this.toastMessage = this.translate.instant('forgotPassword.success');
        // після успіху ведемо на reset-password
        setTimeout(() => {
          this.router.navigate([`/${this.i18n.currentLanguage}/auth/reset-password`], {
            queryParams: { phone: this.phone }
          });
        }, 4000);
      },
      error: (err) => {
        console.error('Forgot password error', err);
        this.toastMessage = this.translate.instant('forgotPassword.error');
      }
    });
  }
}
