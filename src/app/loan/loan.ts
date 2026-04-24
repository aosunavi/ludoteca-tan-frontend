import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoanService {

  private url = 'http://localhost:8080/loan';

  constructor(private http: HttpClient) {}

  getLoans(filters: any, page: number, size: number): Observable<any> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (filters.gameId) params = params.set('gameId', filters.gameId);
    if (filters.clientId) params = params.set('clientId', filters.clientId);
    if (filters.date) {
      const d = filters.date;
      const date =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');

      params = params.set('date', date);
    }

    return this.http.get(this.url, { params });
  }

  saveLoan(loan: any): Observable<void> {
    return this.http.put<void>(this.url, loan);
  }

  updateLoan(id: number, loan: any): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, loan);
  }

  deleteLoan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}