import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, tap } from "rxjs/operators";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { BondConfigRic } from "../models/bond-config-ric.model";

@Injectable({
  providedIn: "root",
})
export class BondConfigRicService extends ApiService<BondConfigRic> {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.MARKET_API_URL;
  }

  configs$ = super
    .get(environment.MARKET_API_URL + "/Bonds")
    .pipe(tap(console.table), catchError(this.formatErrors));
}
