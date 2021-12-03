import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BaseModel } from "../models/label-config.model";

export const BASE_MODELS_PREFIX = "/BaseModels";

@Injectable({
  providedIn: "root",
})
export class BaseModelService extends ApiService<BaseModel> {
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

  public GetAll(): Observable<BaseModel[]> {
    return this.getAnyList(BASE_MODELS_PREFIX);
  }

  public Add(model: BaseModel): Observable<BaseModel> {
    return this.post(BASE_MODELS_PREFIX, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`${BASE_MODELS_PREFIX}/${id}`);
  }
}
