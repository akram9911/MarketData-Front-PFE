import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BaseModel } from "../models/label-config.model";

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

  public GetAll(path: string): Observable<BaseModel[]> {
    return this.getAnyList(path);
  }

  public Add(path: string, model: BaseModel): Observable<BaseModel> {
    return this.post(path, model);
  }

  public Delete(path: string, id: number): Observable<any> {
    return this.delete(`${path}/${id}`);
  }
}
