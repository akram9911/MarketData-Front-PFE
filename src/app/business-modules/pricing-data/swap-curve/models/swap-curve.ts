import { IModel } from "src/app/core/models/model";

export class FundingCurveSWAP implements  IModel {
    ID:number;
    RowVersion:number;
    CreatedOn:Date;
    Currency:string;
    Tenor:string;
    CurveName:string;
    Description:string;
    MaturityDate:Date;
    Rate:number;
    TradeDate:number;
}

export class FundingCurveSWAPDto{
    Currency:string;
    Tenor:string;
    CurveName:string;
    Description:string;
    MaturityDate:Date;
    Rate:number;
    TradeDate:number;
}