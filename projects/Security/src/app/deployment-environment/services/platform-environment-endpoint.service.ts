import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { environment } from "src/environments/environment";
import { PlatformEnvironmentEndpoint } from "../models/deployment-environment.model";

@Injectable({
  providedIn: "root",
})
export class PlatformEnvironmentEndpointService extends ApiService<PlatformEnvironmentEndpoint> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<PlatformEnvironmentEndpoint[]> {
    return this.getAnyList("/PlatformEnvironmentEndPoints");
  }

  public Add(model: any): Observable<PlatformEnvironmentEndpoint> {
    return this.post("/PlatformEnvironmentEndPoints", model);
  }

  public Edit(id: number, model: any): Observable<PlatformEnvironmentEndpoint> {
    return this.put(`/PlatformEnvironmentEndPoints/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/PlatformEnvironmentEndPoints/${id}`);
  }
}
