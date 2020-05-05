export enum EntityType{
    BondDeal,
    EquityDeal,
    FXForward,
    FXSpot,
    SwapDeal,
    IamDeal,
    RepoDeal
}

export const EntityTypeMap = new Map<number , string> ([
    [EntityType.BondDeal , "BondDeal"],
    [EntityType.EquityDeal , "EquityDeal"],
    [EntityType.FXForward , "FXForward"],
    [EntityType.FXSpot , "FXSpot"],
    [EntityType.SwapDeal , "SwapDeal"],
    [EntityType.IamDeal , "IamDeal"],
    [EntityType.RepoDeal , "RepoDeal"]
  ])

