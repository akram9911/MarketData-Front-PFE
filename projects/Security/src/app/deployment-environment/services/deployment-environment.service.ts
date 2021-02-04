import { DatePipe } from "@angular/common";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { environment } from "src/environments/environment";
import { DeploymentEnvironment } from "../models/deployment-environment.model";

@Injectable({
  providedIn: "root",
})
export class DeploymentEnvironmentService {
  headers: HttpHeaders;
  constructor(protected http: HttpClient) {
    this.headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
  }

  public GetAll(): Observable<DeploymentEnvironment[]> {
    return this.http.get<DeploymentEnvironment[]>(
      environment.SECURITY_API_URL + "/DeploymentEnvironment",
      { headers: this.headers }
    );
  }

  public GetById(id): Observable<DeploymentEnvironment> {
    return this.http.get<DeploymentEnvironment>(
      environment.SECURITY_API_URL + +`/DeploymentEnvironment/${id}/3`,
      { headers: this.headers }
    );
  }

  public GetByShortName(shortName): Observable<DeploymentEnvironment> {
    return this.http.get<DeploymentEnvironment>(
      environment.SECURITY_API_URL +
        `/DeploymentEnvironment/GetEnvironment?environmentShortName=${shortName}`,
      { headers: this.headers }
    );
  }

  public Add(model: any): Observable<DeploymentEnvironment> {
    return this.http.post<DeploymentEnvironment>(
      environment.SECURITY_API_URL + "/DeploymentEnvironment",
      model,
      { headers: this.headers }
    );
  }

  public Edit(id: number, model: any): Observable<DeploymentEnvironment> {
    return this.http.put<DeploymentEnvironment>(
      environment.SECURITY_API_URL + `/DeploymentEnvironment/${id}`,
      model,
      { headers: this.headers }
    );
  }

  public Delete(id: number): Observable<any> {
    return this.http.delete(
      environment.SECURITY_API_URL + `/DeploymentEnvironment/${id}`,
      { headers: this.headers }
    );
  }
}
