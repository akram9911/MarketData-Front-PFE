import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Fixing } from "../models/configuration.model";
import Routes from "../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class FixingService extends ApiService<Fixing> {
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
  ): Observable<HttpResponse<Fixing[]>> {
    return super.getPagedList(
      Routes.api_fixing_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_fixing_prefix + CommonRoutes.api_count_suffix
    );
  }
  public GetAll(): Observable<Fixing[]> {
    return super.getAnyList(Routes.api_fixing_prefix);
  }

  public GetById(id: number): Observable<Fixing> {
    return super.get(Routes.api_fixing_prefix + id + "/2");
  }

  public Add(model): Observable<Fixing> {
    return super.post(Routes.api_fixing_prefix, model);
  }

  public Edit(model, id: number): Observable<Fixing> {
    return super.put(Routes.api_fixing_prefix + id, model);
  }

  public Delete(id: number): Observable<Fixing> {
    return super.delete(Routes.api_fixing_prefix + id);
  }
}
