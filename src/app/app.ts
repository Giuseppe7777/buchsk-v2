import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageRouteService } from './core/services/language-route.service';
import { StartupRedirectService } from './core/services/startup-redirect.service';
import { Navbar } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  private _langRoute = inject(LanguageRouteService);
  private _startupRedirect = inject(StartupRedirectService);
}

// import { Component, inject, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { LanguageRouteService } from './core/services/language-route.service';
// import { StartupRedirectService } from './core/services/startup-redirect.service';
// import { Navbar } from './shared/components/navbar/navbar.component';
// import { CompanyTestService } from './core/services/company-test.service';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, Navbar],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('frontend');

//   private _langRoute = inject(LanguageRouteService);
//   private _startupRedirect = inject(StartupRedirectService);
//   private companyTest = inject(CompanyTestService);

//   testIco() {
//     const token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpYXQiOjE3NjIyNzMwOTIsImV4cCI6MTc2MjI3NjY5Miwicm9sZXMiOlsiUk9MRV9BRE1JTiIsIlJPTEVfVVNFUiJdLCJ1c2VybmFtZSI6Iis0MzY2MDk3MjAzNzIifQ.UYsVnFi0lh-QGpoiDk3nWeLfUgtqJMVvHt-2H-1GgpS18A_fUyFWGQMd6Yx8lU6oZ-e8B-U0QbWF6MdiX7QEvjKQXjgi0r9dIHxSBwtaxf0mEC1uKFYPBhoSte7kzKiTj1CIMwkxMsPP2ZxQNkONZ1C8ynlNUcDhPbolV5NMEwJkO03OU6Fpp4CRRsC2Ofk_2F9zaFr71wJGr_2MByNidwp9xj3_CpfY40jVhguZCA0h3SPmEBzZ268jK7nn0tsb_WM7hs7ZE0SgfF2M--mv8f3Dsl8JNJJnSMxUrzn9Ar6zgLZ4zwhLlV4VWxSBnLtf1NZWA9bsBoDhHYuUPLSOdg';
//     const ico = '55685366';

//     this.companyTest.getCompanyData(ico, token).subscribe({
//       next: data => console.log('✅ API Response:', data),
//       error: err => console.error('❌ API Error:', err)
//     });
//   }
// }
