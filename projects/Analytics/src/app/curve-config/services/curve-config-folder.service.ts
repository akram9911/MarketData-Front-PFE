import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CurveConfigFolder } from "../models/configuration.model";
import Routes from "../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class CurveConfigFolderService extends ApiService<CurveConfigFolder> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<CurveConfigFolder[]>> {
    return super.getPagedList(
      Routes.api_folder_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_folder_prefix + CommonRoutes.api_count_suffix
    );
  }
  public GetAll(): Observable<CurveConfigFolder[]> {
    return super.getAnyList(Routes.api_folder_prefix);
  }

  public GetById(id: number): Observable<CurveConfigFolder> {
    return super.get(Routes.api_folder_prefix + id + "/2");
  }

  public Add(model): Observable<CurveConfigFolder> {
    return super.post(Routes.api_folder_prefix, model);
  }

  public Edit(model, id: number): Observable<CurveConfigFolder> {
    return super.put(Routes.api_folder_prefix + id, model);
  }

  public Delete(id: number): Observable<CurveConfigFolder> {
    return super.delete(Routes.api_folder_prefix + id);
  }
}
