import { Time } from '@angular/common'

export class CurveSearchCriteria{
  ChainRic : string
  InstrumentTemplate : string
  TradeDate : Date
  SnapDateStart : Date
  SnapDateEnd : Date
  DssSnapTime : Date
  SnapTime : Time

  CreatedOn : Date
  TradeDateStart : Date
  TradeDateEnd : Date

  pageNo : number
  pageSize : number
}


export class CurveSearchCriteriaRics{
  ChainRic : string[]
  InstrumentTemplate : string
  TradeDate : Date
  SnapDateStart : Date
  SnapDateEnd : Date
  DssSnapTime : Date
  SnapTime : Time

  CreatedOn : Date
  TradeDateStart : Date
  TradeDateEnd : Date

  pageNo : number
  pageSize : number
}
