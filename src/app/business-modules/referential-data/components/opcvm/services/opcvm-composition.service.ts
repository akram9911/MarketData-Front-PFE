import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { BondDto } from "../../../entities/models/bond-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";
import { OpcvmComposition } from "../models/opcvm.model";
import { OpcvmCompositionDto } from "../models/opcvm-dto.model";

@Injectable({
  providedIn: "root",
})
export class OpcvmCompositionService extends ApiService<OpcvmComposition> {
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
  ): Observable<HttpResponse<OpcvmComposition[]>> {
    return super.getPagedList(
      Routes.api_opcvm_composition_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_opcvm_composition_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<OpcvmComposition> {
    return super.get(Routes.api_opcvm_composition_prefix + id + "/2");
  }

  public GetByOpcvmId(id: number): Observable<OpcvmComposition[]> {
    return super.getAnyList(Routes.api_opcvm_composition_prefix + `byOpcvm?id=${id}`);
  }


  public Add(model: OpcvmCompositionDto): Observable<OpcvmComposition> {
    return super.post(Routes.api_opcvm_composition_prefix, model);
  }

  public Edit(id: number, model: OpcvmCompositionDto): Observable<OpcvmComposition> {
    return super.put(Routes.api_opcvm_composition_prefix + id, model);
  }

  public AddItems(models: OpcvmCompositionDto[]): Observable<OpcvmComposition[]> {
    return super.postAny<OpcvmComposition>(
      Routes.api_opcvm_composition_prefix + "Items",
      models
    );
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_opcvm_composition_prefix + id);
  }
}
