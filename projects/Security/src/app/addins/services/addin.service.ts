import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Addin } from "../models/addin.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import { AddinDto } from "../models/addin-dto.model";
import { AffectedAddin } from "../models/affected-addin.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class AddinService extends ApiService<Addin> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<Addin[]> {
    return super.getAnyList<Addin>(Routes.api_addin_prefix);
  }

  public GetById(id: number): Observable<Addin> {
    return super.get(Routes.api_addin_prefix + id + "/2");
  }

  public GetAddinsByUserId(userId: number): Observable<AffectedAddin[]> {
    return super.getAnyList<AffectedAddin>(
      Routes.api_addin_prefix + "?userId=" + userId
    );
  }

  public Edit(model: AddinDto, id: number): Observable<Addin> {
    return super.put(Routes.api_addin_prefix + id, model);
  }

  public Add(model: AddinDto): Observable<Addin> {
    return super.post(Routes.api_addin_prefix, model);
  }

  public Delete(id: number): Observable<Addin> {
    return super.delete(Routes.api_addin_prefix + id);
  }
}
