import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private readonly base = '/ruz/company';

  constructor(private api: ApiService) {}

  /**
   * Отримати дані поточної компанії (поточний користувач)
   */
  getMyCompanyDecoded(): Observable<any> {
    return this.api.get(`${this.base}/me/decoded`);
  }

  /**
   * Отримати компанію за ID (адмін або тест)
   */
  getCompanyDecodedById(id: number): Observable<any> {
    return this.api.get(`${this.base}/${id}/decoded`);
  }
}
