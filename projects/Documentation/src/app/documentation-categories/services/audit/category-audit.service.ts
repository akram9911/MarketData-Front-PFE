import { Injectable } from "@angular/core";
import { CategoryAudit } from "../../models/audit/category-audit.model";
import { HttpClient } from "@angular/common/http";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CategoryAuditService extends ApiAuditService<CategoryAudit> {
  constructor(protected http: HttpClient, protected env : EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetById(id: number): Observable<CategoryAudit> {
    return super.get(
      Routes.api_categories_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<CategoryAudit[]> {
    return super.getList(
      Routes.api_categories_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_categories_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
