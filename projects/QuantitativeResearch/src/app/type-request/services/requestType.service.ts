import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { RequestType } from "../models/requestType.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";

import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RequestTypeService extends ApiService<RequestType> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<RequestType> {
    return super.get(Routes.api_type_request_prefix + id);
  }

  public GetAll(): Observable<RequestType[]> {
    return super.getList(Routes.api_type_request_prefix);
  }

  public Add(element: RequestType): Observable<RequestType> {
    return this.post(Routes.api_type_request_prefix, element);
  }

  public Update(id: number, element: RequestType): Observable<any> {
    return this.put(Routes.api_type_request_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_type_request_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<RequestType[]>> {
    return super.getPagedList(
      Routes.api_type_request_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_type_request_prefix + CommonRoutes.api_count_suffix
    );
  }
}
