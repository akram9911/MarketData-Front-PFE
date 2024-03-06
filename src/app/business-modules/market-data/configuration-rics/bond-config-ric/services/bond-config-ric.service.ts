import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { catchError, tap } from "rxjs/operators";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { environment } from "src/environments/environment";
import { BondconfigRicDto } from "../models/bond-config-ric-dto.model";
import { BondConfigRic } from "../models/bond-config-ric.model";

@Injectable({
  providedIn: "root",
})
export class BondConfigRicService extends ApiService<BondConfigRic> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  configs$ = super
    .get(environment.MARKET_API_URL + "/Bonds")
    .pipe(tap(console.table), catchError(this.formatErrors));

  public GetAll(): Observable<BondConfigRic[]> {
    return this.getAnyList("/Bonds");
  }

  public Add(model: BondconfigRicDto): Observable<BondConfigRic> {
    return this.post("/Bonds", model);
  }

  public Edit(id: number, model: BondconfigRicDto): Observable<BondConfigRic> {
    return this.put(`/Bonds/${id}`, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(`/Bonds/${id}`);
  }
  public Download( filename: string) {
    return super.download(
      "/Bonds/Download",
      filename
    );
  }
}
