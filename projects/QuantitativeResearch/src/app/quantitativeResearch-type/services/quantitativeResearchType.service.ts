import { Injectable } from "@angular/core";
import { QuantitativeResearchType } from "../models/quantitativeResearchType.model";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { DatePipe } from "@angular/common";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";

import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class QuantitativeResearchTypeService extends ApiService<QuantitativeResearchType> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<QuantitativeResearchType> {
    return super.get(Routes.api_rechercheTypes_prefix + id);
  }

  public GetAll(): Observable<QuantitativeResearchType[]> {
    return super.getList(Routes.api_rechercheTypes_prefix);
  }

  public Add(
    element: QuantitativeResearchType
  ): Observable<QuantitativeResearchType> {
    return this.post(Routes.api_rechercheTypes_prefix, element);
  }

  public Update(
    id: number,
    element: QuantitativeResearchType
  ): Observable<any> {
    return this.put(Routes.api_rechercheTypes_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_rechercheTypes_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<QuantitativeResearchType[]>> {
    return super.getPagedList(
      Routes.api_rechercheTypes_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_rechercheTypes_prefix + CommonRoutes.api_count_suffix
    );
  }
}
