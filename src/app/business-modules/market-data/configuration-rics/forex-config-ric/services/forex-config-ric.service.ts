import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { ForexConfigRicDto } from "../models/forex-config-ric-dto.model";
import { ForexConfigRic } from "../models/forex-config-ric.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class ForexConfigRicService extends ApiService<ForexConfigRic> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<ForexConfigRic[]>> {
    return super.getPagedList(
      "/Forexes?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<ForexConfigRic[]> {
    return this.getAnyList("/Forexes");
  }

  public GetById(id: number): Observable<ForexConfigRic> {
    return this.get(`/Forexes/${id}/2`);
  }

  public Add(model: ForexConfigRicDto): Observable<ForexConfigRic> {
    return this.post("/Forexes", model);
  }

  public Edit(
    id: number,
    model: ForexConfigRicDto
  ): Observable<ForexConfigRic> {
    return this.put(`/Forexes/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/Forexes/${id}`);
  }
  public Download( filename: string) {
    return super.download(
      "/Forexes/Download",
      filename
    );
  }
}
