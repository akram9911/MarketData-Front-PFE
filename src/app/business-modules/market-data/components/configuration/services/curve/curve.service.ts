import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Curve } from "../../models/curve/curve.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../../helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CurveService extends ApiService<Curve> {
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
  ): Observable<HttpResponse<Curve[]>> {
    return super.getPagedList(
      Routes.api_curve_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<Curve[]> {
    return super.getAnyList(Routes.api_curve_prefix);
  }

  public GetById(id: number): Observable<Curve> {
    return super.get(Routes.api_curve_prefix + id + "/2");
  }
}
