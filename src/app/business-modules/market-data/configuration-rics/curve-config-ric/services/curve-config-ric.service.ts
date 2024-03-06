import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { environment } from "src/environments/environment";
import { CurveConfigRicDto } from "../models/curve-config-ric-dto.model";
import { CurveConfigRic } from "../models/curve-config-ric.model";

@Injectable({
  providedIn: "root",
})
export class CurveConfigRicService extends ApiService<CurveConfigRic> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetAll(): Observable<CurveConfigRic[]> {
    return this.getAnyList("/Curves");
  }

  public GetById(id: number): Observable<CurveConfigRic> {
    return this.get(`/Curves/${id}/2`);
  }

  public Add(model: CurveConfigRicDto): Observable<CurveConfigRic> {
    return this.post("/Curves", model);
  }

  public Edit(
    id: number,
    model: CurveConfigRicDto
  ): Observable<CurveConfigRic> {
    return this.put(`/Curves/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/Curves/${id}`);
  }
  public Download( filename: string) {
    return super.download(
      "/Curves/Download",
      filename
    );
  }
}
