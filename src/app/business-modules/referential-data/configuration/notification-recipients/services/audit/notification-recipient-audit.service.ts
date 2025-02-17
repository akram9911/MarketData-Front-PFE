import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { NotificationRecipientAudit } from "../../models/audit/notification-recipient-audit.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { NotificationRecipient } from "../../models/notification-recipient.model";

@Injectable({
  providedIn: "root",
})
export class NotificationRecipientAuditService extends ApiAuditService<NotificationRecipientAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<NotificationRecipientAudit> {
    return super.get(
      Routes.api_notification_recipients_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<NotificationRecipientAudit[]> {
    return super.getList(
      Routes.api_notification_recipients_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_notification_recipients_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
