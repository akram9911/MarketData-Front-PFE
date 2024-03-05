import { Inject, Injectable } from "@angular/core";
import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { HttpClient, HttpContext, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { environment } from "src/environments/environment";
import { BasicModel } from "../../common/models/basic-model.model";
import {
  Guarantor,
  Issuer,
  CentralizingAgent,
  EconomicAgent,
} from "../../common/models/common-models.model";
import { EnvService } from "src/app/core/services/settings/env.service";
import { IndiceSegmentation, NatureIndice, SecteurIndice, TypeIndice } from "../../indices/models/common.model";

@Injectable()
export class EntityService<T> extends ApiService<T> {
  endpoint = "";
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe,
    @Inject("endpoint") endpoint: string
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
    this.endpoint = endpoint;
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<T[]>> {
    return super.getPagedList(
      this.endpoint + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<T[]> {
    return super.getCommon(
      this.endpoint,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  public Count(): Observable<number> {
    return super.count(this.endpoint + CommonRoutes.api_count_suffix);
  }

  public Add(model: any): Observable<T> {
    return super.post(this.endpoint, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(this.endpoint + id);
  }

  public Update(id: number, model: BasicModel): Observable<any> {
    return super.put(this.endpoint + id, model);
  }

  public Download( filename: string) {
    return super.download(
      this.endpoint + CommonRoutes.api_download_suffix,
      filename
    );
  }
}

@Injectable({
  providedIn: "root",
})
export class IssuerService extends EntityService<Issuer> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_issuer_prefix);
  }
}
@Injectable({
  providedIn: "root",
})
export class GuarantorService extends EntityService<Guarantor> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_guarantor_prefix);
  }
}
@Injectable({
  providedIn: "root",
})
export class CentralizingAgentService extends EntityService<CentralizingAgent> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_centralizing_agent_prefix);
  }
}
@Injectable({
  providedIn: "root",
})
export class EconomicAgentService extends EntityService<EconomicAgent> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_economic_agent_prefix);
  }
}

@Injectable({
  providedIn: "root",
})
export class SecteurIndiceService extends EntityService<SecteurIndice> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_secteur_indice_prefix);
  }
}
@Injectable({
  providedIn: "root",
})
export class TypeIndiceService extends EntityService<TypeIndice> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_type_indice_prefix);
  }
}
@Injectable({
  providedIn: "root",
})
export class NatureIndiceService extends EntityService<NatureIndice> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_nature_indice_prefix);
  }
}

@Injectable({
  providedIn: "root",
})
export class IndiceSegmentationService extends EntityService<IndiceSegmentation> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(env, http, datePipe, Routes.api_segmentation_indice_prefix);
  }
}
