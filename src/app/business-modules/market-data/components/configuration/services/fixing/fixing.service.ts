import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Fixing } from "../../models/fixing/fixing.model";
import { Curve } from "../../models/curve/curve.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FixingService extends ApiService<Fixing> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.MARKET_API_URL;
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Fixing[]>> {
    return super.getPagedList(
      Routes.api_fixings_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<Fixing[]> {
    return super.getAnyList(Routes.api_fixings_prefix);
  }

  public GetById(id: number): Observable<Fixing> {
    return super.get(Routes.api_fixings_prefix + id + "/2");
  }

  public GetByDescription(description: string): Observable<Fixing[]> {
    return super.getAnyList<Fixing>(
      Routes.api_fixings_prefix + `?description=${description}`
    );
  }
}
