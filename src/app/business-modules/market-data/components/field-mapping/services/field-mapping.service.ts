import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { DssField } from "../models/field-mapping.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FieldMappingService extends ApiService<DssField> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<DssField[]>> {
    return super.getPagedList(
      Routes.api_dssfield_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetById(id: number): Observable<DssField> {
    return super.get(Routes.api_dssfield_prefix + id);
  }

  public GetAll(): Observable<DssField[]> {
    return super.getAnyList<DssField>(Routes.api_dssfield_prefix);
  }

  public Add(model: DssField): Observable<DssField> {
    return super.post(Routes.api_dssfield_prefix, model);
  }

  public Edit(dssId: number, model: DssField): Observable<any> {
    return super.put(Routes.api_dssfield_prefix + dssId, model);
  }

  public Delete(dssId: number): Observable<any> {
    return super.delete(Routes.api_dssfield_prefix + dssId);
  }
}
