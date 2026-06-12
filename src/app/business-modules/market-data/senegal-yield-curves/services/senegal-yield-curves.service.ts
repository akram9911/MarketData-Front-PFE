import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SenegalYieldCurvesService {
  constructor(private http: HttpClient) {}

  generate(startDate: string, endDate: string): Observable<any> {
    const url =
      `${environment.MARKET_API_URL}/SenegalYieldCurves/Search` +
      `?tradeDateStart=${startDate}` +
      `&tradeDateEnd=${endDate}` +
      `&pageNo=1` +
      `&pageSize=1000` +
      `&api-version=1`;

    return this.http.get(url);
  }

  importSenegalYieldCurveRange(startDate: string, endDate: string): Observable<any> {
    const url =
      `${environment.MARKET_API_URL}/UmoaYieldCurves/import-senegal-range` +
      `?api-version=1`;

    const body = {
      dateStart: startDate,
      dateEnd: endDate
    };

    return this.http.post(url, body);
  }
}