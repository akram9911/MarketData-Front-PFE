import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { RequiredFieldsAudit } from "../../models/audit/required-fields-audit.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class RequiredFieldsAuditService extends ApiAuditService<RequiredFieldsAudit> {
  constructor(protected http: HttpClient) {
    super(http);
    this.api_url = environment.REFERENTIAL_API_URL;
  }

  public GetById(id: number): Observable<RequiredFieldsAudit> {
    return super.get(
      Routes.api_required_fields_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<RequiredFieldsAudit[]> {
    return super.getList(
      Routes.api_required_fields_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_required_fields_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
