import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { FixingConfigRicDto } from "../models/fixing-config-ric-dto.model";
import { FixingConfigRic } from "../models/fixing-config-ric.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class FixingConfigRicService extends ApiService<FixingConfigRic> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetAll(): Observable<FixingConfigRic[]> {
    return this.getAnyList("/Fixings");
  }

  public GetById(id: number): Observable<FixingConfigRic> {
    return this.get(`/Fixings/${id}/2`);
  }

  public Add(model: FixingConfigRicDto): Observable<FixingConfigRic> {
    return this.post("/Fixings", model);
  }

  public Edit(
    id: number,
    model: FixingConfigRicDto
  ): Observable<FixingConfigRic> {
    return this.put(`/Fixings/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/Fixings/${id}`);
  }
  public Download( filename: string) {
    return super.download(
      "/Fixings/Download",
      filename
    );
  }
}
