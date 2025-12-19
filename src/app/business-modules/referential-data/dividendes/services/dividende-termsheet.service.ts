import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { TermSheet } from "../../common/models/termsheet.model";
import { DividendeTermSheet } from "../models/dividende-term-sheet.model";

@Injectable({
  providedIn: "root",
})
export class DividendeTermsheetService extends ApiService<DividendeTermSheet> {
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
  ): Observable<HttpResponse<DividendeTermSheet[]>> {
    return super.getPagedList(
      Routes.api_dividende_termsheet_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_dividende_termsheet_prefix +
        CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<DividendeTermSheet> {
    return super.get(Routes.api_dividende_termsheet_prefix + id + "/2");
  }

  public Add(
    model: DividendeTermSheet
  ): Observable<DividendeTermSheet> {
    return super.post(Routes.api_dividende_termsheet_prefix, model);
  }

  public AddItems(
    models: DividendeTermSheet[]
  ): Observable<DividendeTermSheet[]> {
    console.log(models)
    return super.postAny<DividendeTermSheet>(
      Routes.api_dividende_termsheet_prefix + "Items",
      models
    );
  }

  public Edit(
    id: number,
    model: DividendeTermSheet
  ): Observable<DividendeTermSheet> {
    return super.put(Routes.api_dividende_termsheet_prefix + id, model);
  }

  public UpdateAllByDividende(
    dividendeId: number,
    models: DividendeTermSheet[]
  ): Observable<DividendeTermSheet[]> {
    return super.putAny<DividendeTermSheet>(
      Routes.api_dividende_termsheet_prefix + "ByDividende/" + dividendeId,
      models
    );
  }
}
