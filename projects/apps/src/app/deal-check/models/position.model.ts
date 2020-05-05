export class Position{
    Date: Date
    ISIN: string 
    Quantity: number
    BondName: string 
    BondMaturityDate: string 
}


export class PositionDetail extends Position{
    Folder : string
    DealStatus : string
}