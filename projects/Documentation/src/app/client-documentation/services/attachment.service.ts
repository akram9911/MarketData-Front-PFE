import { Injectable } from "@angular/core";
import { AttachmentDto } from "../models/attachment-dto.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { Attachment } from "../models/attachment.model";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";
import * as FileSaver from "file-saver";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class AttachmentService extends ApiService<Attachment> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetAll(): Observable<Attachment[]> {
    return super.getAnyList<Attachment>(Routes.api_attachments_prefix);
  }

  public GetById(id: number): Observable<Attachment> {
    return super.get(Routes.api_attachments_prefix + id);
  }

  public GetAttachments(id: number): Observable<Blob> {
    return super.getAttachments(Routes.api_attachments_prefix + id);
  }

  public Add(model: FormData, documentContentId): Observable<Attachment> {
    return super.postAttachments(
      Routes.api_attachments_prefix + "?documentContentId=" + documentContentId,
      model
    );
  }

  public Update(id: number, model: AttachmentDto): Observable<any> {
    return super.put(Routes.api_attachments_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_attachments_prefix + id);
  }
}
