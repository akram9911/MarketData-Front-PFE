import { DatePipe } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { Desk } from '../models/configuration.model';
import * as CommonRoutes from 'src/app/core/common/routes'

@Injectable({
  providedIn: 'root'
})
export class DeskService extends ApiService<Desk> {

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Desk[]>> {
    return super.getPagedList(
      "/Desks" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      "/Desks/" + CommonRoutes.api_count_suffix
    );
  }
  public GetAll(): Observable<Desk[]> {
    return super.getAnyList("/Desks/");
  }

  public GetById(id: number): Observable<Desk> {
    return super.get("/Desks/" + id + "/2");
  }

  public Add(model): Observable<Desk> {
    return super.post("/Desks", model);
  }

  public Edit(model, id: number): Observable<Desk> {
    return super.put("/Desks/" + id, model);
  }

  public Delete(id: number): Observable<Desk> {
    return super.delete("/Desks/" + id);
  }
}
