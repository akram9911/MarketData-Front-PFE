import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { EffectiveFundingRate } from "../models/effective-funding-rate.model";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class EffectiveFundingRateService extends ApiService<EffectiveFundingRate> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<EffectiveFundingRate[]>> {
    return super.getPagedList(
      "/EffectiveFundingRates" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      "/EffectiveFundingRates/" + CommonRoutes.api_count_suffix
    );
  }
  public GetAll(): Observable<EffectiveFundingRate[]> {
    return super.getAnyList("/EffectiveFundingRates/");
  }

  public GetById(id: number): Observable<EffectiveFundingRate> {
    return super.get("/EffectiveFundingRates/" + id + "/2");
  }

  public Add(model): Observable<EffectiveFundingRate> {
    return super.post("/EffectiveFundingRates", model);
  }

  public Edit(model, id: number): Observable<EffectiveFundingRate> {
    return super.put("/EffectiveFundingRates/" + id, model);
  }

  public Delete(id: number): Observable<EffectiveFundingRate> {
    return super.delete("/EffectiveFundingRates/" + id);
  }
}
