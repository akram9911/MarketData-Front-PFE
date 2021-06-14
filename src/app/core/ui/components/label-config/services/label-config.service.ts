import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { LabelConfigDto } from "../models/label-config-dto.config";
import { LabelConfig } from "../models/label-config.model";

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

  public GetAll(path: string): Observable<LabelConfig[]> {
    return this.getAnyList(path);
  }

  public Add(path: string, model: LabelConfigDto): Observable<LabelConfig> {
    return this.post(path, model);
  }

  public Edit(
    id,
    path: string,
    model: LabelConfigDto
  ): Observable<LabelConfig> {
    return this.put(`${path}/${id}`, model);
  }

  public Delete(path: string, id: number): Observable<any> {
    return this.delete(`${path}/${id}`);
  }
}
