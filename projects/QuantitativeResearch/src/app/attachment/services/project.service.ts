import { Injectable } from "@angular/core";
import { Attachment } from "../models/attachment.model";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse, HttpHeaders } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";

import { catchError } from "rxjs/operators";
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
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Attachment> {
    return super.get(Routes.api_attachments_prefix + id);
  }

  public GetByRequestId(id: number): Observable<Attachment> {
    return super.get(Routes.api_attachmentsbyrequestId_prefix + id);
  }

  public GetAll(): Observable<Attachment[]> {
    return super.getList(Routes.api_attachments_prefix);
  }

  public Add(element: Attachment): Observable<Attachment> {
    return this.post(Routes.api_attachments_prefix, element);
  }

  public AddAll(elements: Attachment[]): Observable<Attachment> {
    return this.postAll(Routes.api_attachmentsList_prefix, elements);
  }

  public Update(id: number, element: Attachment): Observable<any> {
    return this.put(Routes.api_attachments_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_attachments_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Attachment[]>> {
    return super.getPagedList(
      Routes.api_attachments_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_attachments_prefix + CommonRoutes.api_count_suffix);
  }

  protected postAll(
    path: string,
    body: Attachment[] = []
  ): Observable<Attachment> {
    const headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
    return this.http
      .post<Attachment>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers: headers,
      })
      .pipe(catchError(this.formatErrors));
  }
}
