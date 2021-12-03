import { Injectable } from "@angular/core";
import * as moment from "moment";
import { Observable, of } from "rxjs";
import { Curve, Leg, PricingCurveType, Tenor } from "../models/enum";
import { SwapDealCurveType } from "../models/swap.model";

@Injectable({
  providedIn: "root",
})
export class SwapDealCurveTypeService {
  constructor() {}

  MOCK_DATA: SwapDealCurveType[] = [
    {
      ID: 1,
      RowVersion: 1,
      CreatedOn: new Date(),
      ValidationDate: null,
      SwapDealId: 1611,
      SwapDeal: {
        Comment: "Simulation",
        CreatedOn: null,
        DealStatusId: 2,
        ID: 1611,
        InputModeId: 1,
        KPLUSDealId: 108,
        LastModification: moment("2020-02-14", "yyyy-MM-dd").toDate(),
        LiquidationDate: null,
        RowVersion: 2,
        TradeDate: moment("2019-05-15", "yyyy-MM-dd").toDate(),
        UserId: 13,
        UserIdLast: 11,
        User: null,
        LastUser: null,
        DealStatus: null,
        InputMode: null,
        SwapLegs: [],
      },
      Curve: Curve.Discounting,
      Leg: Leg.One,
      CurrencyId: 3,
      Currency: {
        Description: null,
        ID: 3,
        KPLUSId: 65995,
        Name: "EUROPEAN CURRENCY UNIT",
        RowVersion: 1,
        ShortName: "EUR",
        CreatedOn: null,
      },
      Tenor: Tenor._3M,
      CurveType: PricingCurveType.SwapCurve,
      Name: "Swap 3M EUR",
      Validate: false,
    },
    {

      ID: 2,
      RowVersion: 1,
      CreatedOn: new Date(),
      ValidationDate: null,
      SwapDealId: 106,
      SwapDeal: {
        Comment: "Simulation",
CreatedOn: null,
DealStatus: null,
DealStatusId: 2,
ID: 1609,
InputMode: null,
InputModeId: 1,
KPLUSDealId: 106,
LastModification: moment("2020-02-14", "yyyy-MM-dd").toDate(),
LastUser: null,
LiquidationDate: null,
RowVersion: 2,
SwapLegs: null,
TradeDate: moment( "2019-05-15" , "yyyy-MM-dd").toDate(),
User: null,
UserId: 13,
UserIdLast: 11,
      },
      Curve: Curve.Discounting,
      Leg: Leg.Two,
      CurrencyId: 3,
      Currency: {
        Description: null,
        ID: 3,
        KPLUSId: 65995,
        Name: "EUROPEAN CURRENCY UNIT",
        RowVersion: 1,
        ShortName: "EUR",
        CreatedOn: null,
      },
      Tenor: Tenor._6M,
      CurveType: PricingCurveType.SwapCurve,
      Name: "Swap 6M EUR",
      Validate: false,
    },
  ];

  public GetAll(): Observable<SwapDealCurveType[]> {
    return of(this.MOCK_DATA);
  }
}
