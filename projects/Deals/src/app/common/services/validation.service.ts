import { HttpClient, HttpResponse } from "@angular/common/http";
import { Validation } from "../validation.model";
import { ApiService } from "src/app/core/services/api.service";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class ValidationService extends ApiService<Validation> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Validation[]>> {
    return super.getPagedList(
      Routes.api_validation_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<Validation[]> {
    return super.getAnyList<Validation>(Routes.api_validation_prefix);
  }
}
