import { Injectable } from "@angular/core";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ApiService } from "src/app/core/services/api.service";
import { RequiredFields } from "../models/required-fields.model";
import { Observable } from "rxjs";
import { RequiredFieldsDto } from "../models/required-field-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RequiredFieldsService extends ApiService<RequiredFields> {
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
  ): Observable<HttpResponse<RequiredFields[]>> {
    return super.getPagedList(
      Routes.api_required_fields_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<RequiredFields[]> {
    return super.getAnyList<RequiredFields>(Routes.api_required_fields_prefix);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_required_fields_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<RequiredFields> {
    return super.get(Routes.api_required_fields_prefix + id + "/2");
  }

  public Add(model: RequiredFieldsDto): Observable<RequiredFields> {
    return super.post(Routes.api_required_fields_prefix, model);
  }

  public Update(
    id: number,
    model: RequiredFieldsDto
  ): Observable<RequiredFields> {
    return super.put(Routes.api_required_fields_prefix + id, model);
  }

  public Delete(id: number): Observable<RequiredFields> {
    return super.delete(Routes.api_required_fields_prefix + id);
  }

  public Download( filename: string) {
    return super.download(
      Routes.api_required_fields_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
