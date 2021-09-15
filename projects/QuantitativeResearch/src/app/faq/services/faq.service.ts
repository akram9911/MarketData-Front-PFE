import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { Faq } from "../models/faq.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FaqService extends ApiService<Faq> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Faq> {
    return super.get(Routes.api_faqs_prefix + id);
  }

  public GetAll(): Observable<Faq[]> {
    return super.getList(Routes.api_faqs_prefix);
  }

  public Add(element: Faq): Observable<Faq> {
    return this.post(Routes.api_faqs_prefix, element);
  }

  public Update(id: number, element: Faq): Observable<any> {
    return this.put(Routes.api_faqs_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_faqs_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Faq[]>> {
    return super.getPagedList(
      Routes.api_faqs_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_faqs_prefix + CommonRoutes.api_count_suffix);
  }
}
