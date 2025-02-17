import { Injectable } from "@angular/core";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ApiService } from "src/app/core/services/api.service";
import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";
import { NotificationRecipient } from "../models/notification-recipient.model";
import { NotificationRecipientDto } from "../models/notification-recipient-dto.model";

@Injectable({
  providedIn: "root",
})
export class NotificationRecipientService extends ApiService<NotificationRecipient> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<NotificationRecipient[]>> {
    return super.getPagedList(
      Routes.api_notification_recipients_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<NotificationRecipient[]> {
    return super.getAnyList<NotificationRecipient>(Routes.api_notification_recipients_prefix);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_notification_recipients_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<NotificationRecipient> {
    return super.get(Routes.api_notification_recipients_prefix + id );
  }

  public Add(model: NotificationRecipientDto): Observable<NotificationRecipient> {
    return super.post(Routes.api_notification_recipients_prefix, model);
  }

  public Update(
    id: number,
    model: NotificationRecipientDto
  ): Observable<NotificationRecipient> {
    return super.put(Routes.api_notification_recipients_prefix + id, model);
  }

  public Delete(id: number): Observable<NotificationRecipient> {
    return super.delete(Routes.api_notification_recipients_prefix + id);
  }

  public Download( filename: string) {
    return super.download(
      Routes.api_notification_recipients_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
