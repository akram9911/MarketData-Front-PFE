import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { SchedulerJobConfig } from "../components/configuration-heure";

@Injectable({
  providedIn: "root",
})
export class ConfigurationHeureService {
  private apiUrl = `${environment.MARKET_API_URL}/Jobs/Configs`;

  constructor(private http: HttpClient) {}

  getConfigs(): Observable<SchedulerJobConfig[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((res) =>
        (res || []).map((x) => ({
          id: x.Id,
          jobKey: x.JobKey,
          jobName: x.JobName,
          isEnabled: x.IsEnabled,
          hour: x.Hour,
          minute: x.Minute,
          timeZoneId: x.TimeZoneId,
          timeoutSeconds: x.TimeoutSeconds,
          updatedAt: x.UpdatedAt,
        }))
      )
    );
  }

  updateConfig(id: number, request: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, request);
  }
}