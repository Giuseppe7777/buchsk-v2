import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CompanyTestService {
  private http = inject(HttpClient);
  private apiUrl = 'https://127.0.0.1:8000/api/v1/auth/test-ico';

  getCompanyData(ico: string, token: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });

    return this.http.get(`${this.apiUrl}/${ico}`, { headers });
  }
}
