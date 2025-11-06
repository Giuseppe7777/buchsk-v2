import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../core/services/company.service';
import { PickLangPipe } from '../../shared/pick-lang-pipe';
import { TranslationService } from '../../core/services/translation.service';
import { TranslateModule } from '@ngx-translate/core'; // ✅ додай це

@Component({
  selector: 'app-dashboard-profile',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule, // ✅ додай це
    PickLangPipe
  ],
  templateUrl: './dashboard-profile.component.html',
  styleUrls: ['./dashboard-profile.component.css']
})
export class DashboardProfileComponent implements OnInit {
  company: any = null;
  currentLang = 'sk';
  loading = true;
  error: string | null = null;

  constructor(
    private companyService: CompanyService,
    private translation: TranslationService
  ) {}

  ngOnInit(): void {
    this.currentLang = this.translation.currentLanguage || 'sk';
    this.loadCompany();
  }

  private loadCompany(): void {
    this.companyService.getMyCompanyDecoded().subscribe({
      next: (data) => {
        this.company = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading company', err);
        this.error = 'Failed to load company data.';
        this.loading = false;
      }
    });
  }
}
