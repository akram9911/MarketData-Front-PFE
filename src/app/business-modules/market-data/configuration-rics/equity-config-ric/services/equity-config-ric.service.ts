import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { EquityConfigRicDto } from "../models/equity-config-ric-dto.model";
import { EquityConfigRic } from "../models/equity-config-ric.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class EquityConfigRicService extends ApiService<EquityConfigRic> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetAll(): Observable<EquityConfigRic[]> {
    return this.getAnyList("/Equities");
  }

  public GetById(id: number): Observable<EquityConfigRic> {
    return this.get(`/Equities/${id}/2`);
  }

  public Add(model: EquityConfigRicDto): Observable<EquityConfigRic> {
    return this.post("/Equities", model);
  }

  public Edit(
    id: number,
    model: EquityConfigRicDto
  ): Observable<EquityConfigRic> {
    return this.put(`/Equities/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/Equities/${id}`);
  }
  public Download( filename: string) {
    return super.download(
      "/Equities/Download",
      filename
    );
  }
}
