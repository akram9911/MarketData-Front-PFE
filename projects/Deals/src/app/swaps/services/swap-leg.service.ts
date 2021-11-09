import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapLeg, SwapLegDto } from "../models/swap.model";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SwapLegService extends ApiService<SwapLeg> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<SwapLeg[]>> {
    return super.getPagedList(
      Routes.api_swapDeal_leg_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_swapDeal_leg_prefix + CommonRoutes.api_count_suffix
    );
  }

  public getAll(): Observable<SwapLeg[]> {
    return super.getList(Routes.api_swapDeal_leg_prefix);
  }

  public getByKplusId(kplusid : number ) : Observable<SwapLeg[]> {
    return super.getList(Routes.api_swapDeal_leg_prefix + `Kplus/${kplusid}`);
  }

  public GetById(id: number): Observable<SwapLeg> {
    return super.get(Routes.api_swapDeal_leg_prefix + id + "/2");
  }

  public Add(model: SwapLeg): Observable<SwapLeg> {
    return this.post(Routes.api_swapDeal_leg_prefix, model);
  }

  public Update(id: number, model: SwapLegDto): Observable<any> {
    return this.put(Routes.api_swapDeal_leg_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_swapDeal_leg_prefix + id);
  }
}
