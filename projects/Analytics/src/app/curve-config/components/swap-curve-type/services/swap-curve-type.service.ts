import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapCurveType } from "../models/swap-curve-type.model";
import Routes from "../../../common/routes";

@Injectable({
  providedIn: "root",
})
export class SwapCurveTypeService extends ApiService<SwapCurveType> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<SwapCurveType> {
    return super.get(Routes.api_swap_curve_type_config_prefix + id);
  }

  public GetAll(): Observable<SwapCurveType[]> {
    return super.getList(Routes.api_swap_curve_type_config_prefix);
  }

  public Add(model): Observable<SwapCurveType> {
    return this.post(Routes.api_swap_curve_type_config_prefix, model);
  }

  public Update(id: number, model: SwapCurveType): Observable<any> {
    return this.put(Routes.api_swap_curve_type_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_swap_curve_type_config_prefix + id);
  }

  public SearchByInstrumentConfig(
    instrumentConfigID
  ): Observable<SwapCurveType[]> {
    return this.getAnyList(
      `${Routes.api_swap_curve_type_config_prefix}Search?instrumentConfigID=${instrumentConfigID}`
    );
  }

  public UpdateFixings(id: number, swapFixingIds): Observable<any> {
    return this.put(
      `${Routes.api_swap_curve_type_config_prefix}?id=${id}`,
      swapFixingIds
    );
  }

  public getFixingsByFolder(folder) : Observable<string[]> {
    return this.getAnyList(Routes.api_swap_curve_type_config_prefix + "?folder="+folder)
  }
}
