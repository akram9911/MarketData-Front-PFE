import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  BondCashFlows,
  BondCashFlowsDto,
} from "../../../bonds/models/bond-cashflow.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CompoIndice } from "../models/compo-indice.model";
import { CompoIndiceDto } from "../models/compo-indice-dto.model";

@Injectable({
  providedIn: "root",
})
export class CompoIndiceService extends ApiService<CompoIndice> {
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
  ): Observable<HttpResponse<CompoIndice[]>> {
    return super.getPagedList(
      Routes.api_compo_indice_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_compo_indice_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<CompoIndice> {
    return super.get(Routes.api_compo_indice_prefix + id + "/2");
  }
  
  public GetByIndice(idIndice: number): Observable<CompoIndice[]> {
    return super.getAnyList<CompoIndice>(
      Routes.api_compo_indice_prefix +"ByIndice/"+ idIndice 
    );
  }

  public Add(model: CompoIndiceDto): Observable<CompoIndice> {
    return super.post(Routes.api_compo_indice_prefix, model);
  }

  public Edit(id: number, model: CompoIndiceDto): Observable<CompoIndice> {
    return super.put(Routes.api_compo_indice_prefix + id, model);
  }

 
  public AddItems(models: CompoIndiceDto[]): Observable<CompoIndice[]> {
    return super.postAny<CompoIndice>(
      Routes.api_compo_indice_prefix + "Items",
      models
    );
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_compo_indice_prefix + id);
  }
}
