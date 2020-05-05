import { BondDeal } from './bonddeal.model'
import { RepoDeal } from './repodeal.model'
import { Position } from './position.model'

export class DealCheck{
    ISIN : string
    BondID : string
    Position : Position 
    ToDayBondDeal : BondDeal
    CollateralYesterDayRepo : RepoDeal
    CollateralYesterDayPET : RepoDeal
    TombeesToDayRepo : RepoDeal
    TombeesToDayPET : RepoDeal
    AlleesToDayRepo : RepoDeal
    AlleesToDayPET : RepoDeal
    GlobalPosition : number
    HasFutureDeals : boolean
}



