import { Time } from "@angular/common";

export class CurveSearchCriteria {
  ChainRic: string[] = [];
  InstrumentTemplate: string;
  TradeDate: Date;
  SnapDateStart: Date;
  SnapDateEnd: Date;
  DssSnapTime: Date;
  SnapTime: Time;
  CreatedOn: Date;
  TradeDateStart: Date;
  TradeDateEnd: Date;
  pageNo: number;
  pageSize: number;

  public constructor(init?: Partial<CurveSearchCriteria>) {
    Object.assign(this, init);
  }

  toggleCriteria(dflt: boolean) {
    if (dflt) {
      this.SnapDateStart = null;
      this.SnapDateEnd = null;
      this.TradeDateStart = null;
      this.TradeDateEnd = null;
    } else {
      this.TradeDate = null;
      this.DssSnapTime = null;
      this.SnapTime = null;
    }
  }
}

export class CurveExportCriteria {
  rics: string[];
  instrumentIds: string[];
  fieldsNameList: string[];
  createdOnStart: string;
  createdOnEnd: string;
  snapTimeStart: string;
  snapTimeEnd: string;
  tradeDateStart: string;
  tradeDateEnd: string;
  snapDateStart: string;
  snapDateEnd: string;
}

export class CurveSearchCriteriaRics {
  ChainRic: string[];
  InstrumentTemplate: string;
  TradeDate: Date;
  SnapDateStart: Date;
  SnapDateEnd: Date;
  DssSnapTime: Date;
  SnapTime: Time;

  CreatedOn: Date;
  TradeDateStart: Date;
  TradeDateEnd: Date;

  pageNo: number;
  pageSize: number;
}
