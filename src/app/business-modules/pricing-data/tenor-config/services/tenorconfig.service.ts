import { Injectable } from "@angular/core";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { TenorConfig } from "../models/tenorconfig.model";
import { HttpResponse, HttpClient } from "@angular/common/http";
import { ApiService } from "src/app/core/services/api.service";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class TenorConfigService extends ApiService<TenorConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<TenorConfig> {
    return super.get(Routes.api_tenorConfig_prefix + id);
  }

  public GetAll(): Observable<TenorConfig[]> {
    return super.getList(Routes.api_tenorConfig_prefix);
  }

  public Add(tenorConfig: TenorConfig): Observable<TenorConfig> {
    return this.post(Routes.api_tenorConfig_prefix, tenorConfig);
  }

  public Update(id: number, tenorConfig: TenorConfig): Observable<any> {
    return this.put(Routes.api_tenorConfig_prefix + id, tenorConfig);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_tenorConfig_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TenorConfig[]>> {
    return super.getPagedList(
      Routes.api_tenorConfig_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_tenorConfig_prefix + CommonRoutes.api_count_suffix
    );
  }
}
