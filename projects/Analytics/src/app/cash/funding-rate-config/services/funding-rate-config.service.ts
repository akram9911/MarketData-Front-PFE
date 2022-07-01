import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { FundingRateConfiguration } from "../models/funding-rate-config.model";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class FundingRateConfigService extends ApiService<FundingRateConfiguration> {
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
  ): Observable<HttpResponse<FundingRateConfiguration[]>> {
    return super.getPagedList(
      "/FundingRateConfigs" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count("/FundingRateConfigs/" + CommonRoutes.api_count_suffix);
  }
  public GetAll(): Observable<FundingRateConfiguration[]> {
    return super.getAnyList("/FundingRateConfigs/");
  }

  public GetById(id: number): Observable<FundingRateConfiguration> {
    return super.get("/FundingRateConfigs/" + id + "/2");
  }

  public Add(model): Observable<FundingRateConfiguration> {
    return super.post("/FundingRateConfigs", model);
  }

  public Edit(model, id: number): Observable<FundingRateConfiguration> {
    return super.put("/FundingRateConfigs/" + id, model);
  }

  public Delete(id: number): Observable<FundingRateConfiguration> {
    return super.delete("/FundingRateConfigs/" + id);
  }
}
