export class RepoDeal{
    ISIN: string
    BondID :number
    Quantity : number
    ValueDate : Date
}


export class RepoDealDetails extends RepoDeal{
    TradeDate : Date
    MaturityDate : Date 
    DealType : string
    Folder : string
    DealStatus : string
}