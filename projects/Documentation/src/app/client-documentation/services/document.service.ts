import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import {Document } from '../models/document.model'
import {DocumentDto } from '../models/document-dto.model'
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";

@Injectable({
  providedIn: 'root'
})
export class DocumentService extends ApiService<Document> {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DOCUMENTATION_API_URL;
  }

  public GetAll(): Observable<Document[]> {
    return super.getAnyList<Document>(Routes.api_documents_prefix);
  }

  public GetById(id: number): Observable<Document> {
    return super.get(Routes.api_documents_prefix + id);
  }

  public Add(model: DocumentDto): Observable<Document> {
    return super.post(Routes.api_documents_prefix, model);
  }

  public Update(id: number, model: DocumentDto): Observable<any> {
    return super.put(Routes.api_documents_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_documents_prefix + id);
  }

}
