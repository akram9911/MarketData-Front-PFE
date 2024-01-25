export enum EntityType {
  Issuer,
  Guarantor,
  CentralizingAgent,
  EconomicAgent,
}

export const EntityTypeMap = new Map<number, string>([
  [EntityType.Guarantor, "Guarantor"],
  [EntityType.Issuer, "Issuer"],
  [EntityType.CentralizingAgent, "CentralizingAgent"],
  [EntityType.EconomicAgent, "EconomicAgent"],
]);
