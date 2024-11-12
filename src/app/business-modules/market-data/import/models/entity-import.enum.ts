export enum ImportEntity {
  VLOpcvm,
  All,
}

export const ImportEntityMap = new Map<number, string>([
  [ImportEntity.VLOpcvm, "VL OPCVM"],
  [ImportEntity.All, "All"],
]);

export enum ImportCommonEntity {
  All,
}

export const ImportCommonEntityMap = new Map<number, string>([
  [ImportCommonEntity.All, "All"],
]);
