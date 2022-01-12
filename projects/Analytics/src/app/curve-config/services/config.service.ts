import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Configuration } from "../models/configuration.model";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class ConfigService extends ApiService<Configuration> {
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
  ): Observable<HttpResponse<Configuration[]>> {
    return super.getPagedList(
      "/Configs" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count("/Configs/" + CommonRoutes.api_count_suffix);
  }
  public GetAll(): Observable<Configuration[]> {
    return super.getAnyList("/Configs/");
  }

  public GetById(id: number): Observable<Configuration> {
    return super.get("/Configs/" + id + "/2");
  }

  public Add(model): Observable<Configuration> {
    return super.post("/Configs", model);
  }

  public Edit(model, id: number): Observable<Configuration> {
    return super.put("/Configs/" + id, model);
  }

  public Delete(id: number): Observable<Configuration> {
    return super.delete("/Configs/" + id);
  }
}
