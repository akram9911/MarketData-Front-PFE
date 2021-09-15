import { Injectable } from "@angular/core";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { Response } from "../models/response.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class ResponseService extends ApiService<Response> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Response> {
    return super.get(Routes.api_responses_prefix + id);
  }

  public GetAll(): Observable<Response[]> {
    return super.getList(Routes.api_responses_prefix);
  }

  public Add(element: Response): Observable<Response> {
    return this.post(Routes.api_responses_prefix, element);
  }

  public Update(id: number, element: Response): Observable<any> {
    return this.put(Routes.api_responses_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_responses_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Response[]>> {
    return super.getPagedList(
      Routes.api_responses_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_responses_prefix + CommonRoutes.api_count_suffix);
  }
}
