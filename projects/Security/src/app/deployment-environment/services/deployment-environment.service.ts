import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { DeploymentEnvironment } from "../models/deployment-environment.model";

@Injectable({
  providedIn: "root",
})
export class DeploymentEnvironmentService extends ApiService<DeploymentEnvironment> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<DeploymentEnvironment[]> {
    return this.getAnyList("/DeploymentEnvironment");
  }

  public GetById(id) : Observable<DeploymentEnvironment>{
    return this.get(`/DeploymentEnvironment/${id}/3`)
  }

  public Add(model: any): Observable<DeploymentEnvironment> {
    return this.post("/DeploymentEnvironment", model);
  }

  public Edit(id: number, model: any): Observable<DeploymentEnvironment> {
    return this.put(`/DeploymentEnvironment/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/DeploymentEnvironment/${id}`);
  }
}
