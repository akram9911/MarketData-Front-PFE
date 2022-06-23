import { DatePipe } from "@angular/common";
import { HttpClient, HttpContext, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { LabelConfigDto } from "../models/label-config-dto.config";
import { LabelConfig } from "../models/label-config.model";

export const CONFIG_PREFIX = "/Configs";
@Injectable({
  providedIn: "root",
})
export class LabelConfigService extends ApiService<LabelConfig> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
  }

  setAPIUrl(projectName): void {
    this.loadApiUrlDynamically(projectName);
  }

  public GetAll(): Observable<LabelConfig[]> {
    return this.getCommon(
      CONFIG_PREFIX,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  public Add(model: LabelConfigDto): Observable<LabelConfig> {
    return this.post(CONFIG_PREFIX, model);
  }

  public GetProperties(model: string): Observable<string[]> {
    return this.getCommon(
      `${CONFIG_PREFIX}/Properties`,
      new HttpParams().append("entity", model),
      new HttpContext().set(CACHED_ROUTE , true)
    );
  }

  public Edit(id, model: LabelConfigDto): Observable<LabelConfig> {
    return this.put(`${CONFIG_PREFIX}/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`${CONFIG_PREFIX}/${id}`);
  }
}
