import { Injectable } from "@angular/core";
import { Tag } from "../models/tag.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class TagService extends ApiService<Tag> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetAll(): Observable<Tag[]> {
    return super.getList(Routes.api_tags_prefix);
  }

  public GetById(id: number): Observable<Tag> {
    return super.get(Routes.api_tags_prefix + id);
  }

  public Add(model: Tag): Observable<Tag> {
    return super.post(Routes.api_tags_prefix, model);
  }

  public Update(id: number, model: Tag): Observable<any> {
    return super.put(Routes.api_tags_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_tags_prefix + id);
  }
}
