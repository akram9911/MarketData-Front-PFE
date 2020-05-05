export enum EntityType {
    Issuer,
    Guarantor,
    CentralizingAgent
  }

  export const EntityTypeMap = new Map<number, string>([
    [EntityType.Guarantor, "Guarantor" ],
    [EntityType.Issuer, "Issuer" ],
    [EntityType.CentralizingAgent, "CentralizingAgent" ],
  ])
