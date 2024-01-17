import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { DealCheck } from "../models/dealcheck.model";
import { RepoDealDetails } from "../models/repodeal.model";
import { BondDealDetail } from "../models/bonddeal.model";
import { PositionDetail } from "../models/position.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DealCheckService {
  // API_URL: string = "http://172.23.23.239:5020/api/v1/";
  //API_URL = "http://platform.cdg.com:5001/api/v1/";
  API_URL:string;
  dealcheck_endpoint = "/dealcheck/";

  yesterDayPositionRepo_endpoint = "RepoDealCheck/YesterDayPositionRepo";
  yesterDayPositionPET_endpoint = "RepoDealCheck/YesterDayPositionPET";
  tombeesToDayRepo_endpoint = "RepoDealCheck/TombeesToDayRepo";
  tombeesToDayPET_endpoint = "RepoDealCheck/TombeesToDayPET";
  allerToDayRepo_endpoint = "RepoDealCheck/AllerToDayRepo";
  allerToDayPET_endpoint = "RepoDealCheck/AllerToDayPET";

  bondDealCheck_endpoint = "BondDealCheck";
  Position_endpoint = "Position";

  FutureValueDate_suffix = "/FutureValueDate";

  constructor(private httpclient: HttpClient, protected envService: EnvService) {
    this.loadApiUrlDynamically('dealcheck');
  }

  async loadApiUrlDynamically(projectName: string) {
    await this.envService.Deps$.subscribe((res) => {
      this.API_URL = res.PlatformEnvironmentEndPoints.find(
        (x) => x.Project.Name == projectName
      ).UrlEndPoint.trimRight();
    });
}

  public getAll(valueDate, withPending: boolean): Observable<DealCheck[]> {
    console.log('dealcheck');
    console.log(this.API_URL);
    return this.httpclient.get<DealCheck[]>(
      this.API_URL +
        this.dealcheck_endpoint +
        "?valuedate=" +
        valueDate +
        "&withPending=" +
        withPending
    );
  }

  public getYesterDayPositionRepo(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.yesterDayPositionRepo_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getYesterDayPositionPET(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.yesterDayPositionPET_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getTombeesToDayRepo(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.tombeesToDayRepo_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getTombeesToDayPET(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.tombeesToDayPET_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getAllerToDayRepo(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.allerToDayRepo_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getAllerToDayPET(valueDate: string, bondId) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.allerToDayPET_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getFutureAllerToDayRepo(
    valueDate: string,
    bondId,
    withPending: boolean
  ) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.allerToDayRepo_endpoint +
        this.FutureValueDate_suffix +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId +
        "&withPending=" +
        withPending
    );
  }

  public getFutureAllerToDayPET(
    valueDate: string,
    bondId,
    withPending: boolean
  ) {
    return this.httpclient.get<RepoDealDetails[]>(
      this.API_URL +
        this.allerToDayPET_endpoint +
        this.FutureValueDate_suffix +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId +
        "&withPending=" +
        withPending
    );
  }

  public getBondDeal(valueDate: string, bondId) {
    return this.httpclient.get<BondDealDetail[]>(
      this.API_URL +
        this.bondDealCheck_endpoint +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId
    );
  }

  public getFutureBondDeal(valueDate: string, bondId, withPending: boolean) {
    return this.httpclient.get<BondDealDetail[]>(
      this.API_URL +
        this.bondDealCheck_endpoint +
        this.FutureValueDate_suffix +
        "?valuedate=" +
        valueDate +
        "&bondId=" +
        bondId +
        "&withPending=" +
        withPending
    );
  }

  public getPosition(valueDate: string, isin) {
    return this.httpclient.get<PositionDetail[]>(
      this.API_URL +
        this.Position_endpoint +
        "?valuedate=" +
        valueDate +
        "&isin=" +
        isin
    );
  }
}
