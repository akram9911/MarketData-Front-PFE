import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapSchedule, SwapScheduleDto } from "../models/swap.model";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class SwapScheduleService extends ApiService<SwapSchedule> {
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
  ): Observable<HttpResponse<SwapSchedule[]>> {
    return super.getPagedList(
      Routes.api_swapDeal_schedule_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_swapDeal_schedule_prefix + CommonRoutes.api_count_suffix
    );
  }

  public getAll(): Observable<SwapSchedule[]> {
    return super.getList(Routes.api_swapDeal_schedule_prefix);
  }

  public GetById(id: number): Observable<SwapSchedule> {
    return super.get(Routes.api_swapDeal_schedule_prefix + id + "/2");
  }

  public Add(model: SwapSchedule): Observable<SwapSchedule> {
    return this.post(Routes.api_swapDeal_schedule_prefix, model);
  }

  public Update(id: number, model: SwapScheduleDto): Observable<any> {
    return this.put(Routes.api_swapDeal_schedule_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_swapDeal_schedule_prefix + id);
  }
}
