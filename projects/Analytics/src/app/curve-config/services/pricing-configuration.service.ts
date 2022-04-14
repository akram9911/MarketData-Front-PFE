import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Configuration } from "../models/configuration.model";
import * as CommonRoutes from "src/app/core/common/routes";
import Routes from "../common/routes";

@Injectable({
  providedIn: "root",
})
export class PricingConfigurationService extends ApiService<Configuration> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    //super.loadApiUrlDynamically("instrumentchoice");
    this.api_url="http://localhost:39770/api/v1";
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Configuration[]>> {
    return super.getPagedList(
      Routes.api_configuration_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_configuration_prefix + CommonRoutes.api_count_suffix
    );
  }
  public GetAll(): Observable<Configuration[]> {
    return super.getAnyList(Routes.api_configuration_prefix);
  }

  public GetById(id: number): Observable<Configuration> {
    return super.get(Routes.api_configuration_prefix + id + "/2");
  }

  public Add(model): Observable<Configuration> {
    return super.post(Routes.api_configuration_prefix, model);
  }

  public Edit(model, id: number): Observable<Configuration> {
    return super.put(Routes.api_configuration_prefix + id, model);
  }

  public Delete(id: number): Observable<Configuration> {
    return super.delete(Routes.api_configuration_prefix + id);
  }

  public PostComplex(model): Observable<any> {
    return this.post(Routes.api_configuration_prefix + "Complex", model);
  }
  public PutComplex(model, pricingConfigurationId): Observable<any> {
    return this.put(
      Routes.api_configuration_prefix + `Complex/${pricingConfigurationId}`,
      model
    );
  }
  public Activate(id: number): Observable<Configuration> {
    return super.put( Routes.api_configuration_prefix + Routes.api_pricing_configuration_activate_prefix + id);
  }

}
