import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { DefaultValuesConfiguration } from "../models/defualt-value-configuration.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { DefaultValueDto } from "../models/default-value-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DefaultValuesService extends ApiService<DefaultValuesConfiguration> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }
  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<DefaultValuesConfiguration[]>> {
    return super.getPagedList(
      Routes.api_default_values_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<DefaultValuesConfiguration[]> {
    return super.getAnyList<DefaultValuesConfiguration>(
      Routes.api_default_values_prefix
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_default_values_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<DefaultValuesConfiguration> {
    return super.get(Routes.api_default_values_prefix + id + "/2");
  }

  public Add(model: DefaultValueDto): Observable<DefaultValuesConfiguration> {
    return super.post(Routes.api_default_values_prefix, model);
  }

  public Update(
    id: number,
    model: DefaultValueDto
  ): Observable<DefaultValuesConfiguration> {
    return super.put(Routes.api_default_values_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_default_values_prefix + id);
  }

  public Download( filename: string) {
    return super.download(
      Routes.api_default_values_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
