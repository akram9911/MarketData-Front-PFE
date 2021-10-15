import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  SecurityClaim,
  SecurityClaimDto,
} from "../models/security-claim.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class SecurityClaimService extends ApiService<SecurityClaim> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<SecurityClaim[]> {
    return super.getAnyList<SecurityClaim>(Routes.api_security_claim_prefix);
  }
  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<SecurityClaim[]>> {
    return super.getPagedList(
      Routes.api_security_claim_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetById(id: number): Observable<SecurityClaim> {
    return super.get(Routes.api_security_claim_prefix + id + "/2");
  }

  public Edit(model: SecurityClaimDto, id: number): Observable<SecurityClaim> {
    return super.put(Routes.api_security_claim_prefix + id, model);
  }

  public Add(model: SecurityClaimDto): Observable<SecurityClaim> {
    return super.post(Routes.api_security_claim_prefix, model);
  }

  public Delete(id: number): Observable<SecurityClaim> {
    return super.delete(Routes.api_security_claim_prefix + id);
  }

  public AddData(claimId: number, DataId: number): Observable<any> {
    return super.put(
      Routes.api_security_claim_prefix +
        "?id=" +
        claimId +
        "&claimDataId=" +
        DataId
    );
  }

  public DeleteData(claimId: number, DataId: number): Observable<any> {
    return super.delete(
      Routes.api_security_claim_prefix +
        "?id=" +
        claimId +
        "&claimDataId=" +
        DataId
    );
  }

  public GetByUserId(userId: number): Observable<SecurityClaim[]> {
    return super.getAnyList<SecurityClaim>(
      Routes.api_security_claim_prefix + `?userId=${userId}`
    );
  }
}
