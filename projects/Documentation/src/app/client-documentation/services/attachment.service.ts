import { Injectable } from '@angular/core';
import { AttachmentDto } from '../models/attachment-dto.model';
import { ApiService } from 'src/app/core/services/api.service';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import {  Attachment } from '../models/attachment.model';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";

@Injectable({
  providedIn: 'root'
})
export class AttachmentService extends ApiService<Attachment>  {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DOCUMENTATION_API_URL;
  }

  public GetAll(): Observable<Attachment[]> {
    return super.getAnyList<Attachment>(Routes.api_attachments_prefix);
  }

  public GetById(id: number): Observable<Attachment> {
    return super.get(Routes.api_attachments_prefix + id);
  }

  public Add(model: AttachmentDto): Observable<Attachment> {
    return super.post(Routes.api_attachments_prefix, model);
  }

  public Update(id: number, model: AttachmentDto): Observable<any> {
    return super.put(Routes.api_attachments_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_attachments_prefix + id);
  }
}
