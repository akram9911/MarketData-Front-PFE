export class BondDeal{
    ISIN : string
    BondID : number
    Quantity : number
    ValueDate : Date
}

export class BondDealDetail extends BondDeal{
    TradeDate : Date
    DealType : string
    Folder : string
    DealStatus : string
}