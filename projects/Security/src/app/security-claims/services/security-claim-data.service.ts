import { Injectable } from "@angular/core";
import {
  SecurityClaimData,
  SecurityClaimDataDto,
} from "../models/security-claim-data.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class SecurityClaimDataService extends ApiService<SecurityClaimData> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<SecurityClaimData[]> {
    return super.getAnyList<SecurityClaimData>(
      Routes.api_security_claim_data_prefix
    );
  }

  public GetById(id: number): Observable<SecurityClaimData> {
    return super.get(Routes.api_security_claim_data_prefix + id + "/2");
  }

  public Edit(
    model: SecurityClaimDataDto,
    id: number
  ): Observable<SecurityClaimData> {
    return super.put(Routes.api_security_claim_data_prefix + id, model);
  }

  public Delete(id: number): Observable<SecurityClaimData> {
    return super.delete(Routes.api_security_claim_data_prefix + id);
  }

  public Add(model: SecurityClaimDataDto): Observable<SecurityClaimData> {
    return super.post(Routes.api_security_claim_data_prefix, model);
  }
}
