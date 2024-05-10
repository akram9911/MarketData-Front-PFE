export enum ReferenceDate {
  IssueDate,
  MaturityDate,
}

export const ReferenceDateMap = new Map<number, string>([
  [ReferenceDate.IssueDate, "IssueDate"],
  [ReferenceDate.MaturityDate, "MaturityDate"],
]);

export enum CouponMethod {
  MoneyMethod,
  BondMethod,
  MoroccanBondMethod,
}

export const CouponMethodMap = new Map<number, string>([
  [CouponMethod.BondMethod, "BondMethod"],
  [CouponMethod.MoneyMethod, "MoneyMethod"],
  [CouponMethod.MoroccanBondMethod, "MoroccanBondMethod"],
]);

export enum IrregularCoupon {
  Short,
  Long,
}

export const IrregularCouponMap = new Map<number, string>([
  [IrregularCoupon.Long, "Long"],
  [IrregularCoupon.Short, "Short"],
]);

export enum CouponResetDaysEnum {
  Days0= 0, 
  Days5= 5 
}
export const CouponResetDaysEnumMap = new Map<number, string>([
  [CouponResetDaysEnum.Days0, "0 Days"],
  [CouponResetDaysEnum.Days5, "5 Days"],
]);

export enum OptionTypes {
  Put = 1,
  Call,
}
export const OptionTypesMap = new Map<number, string>([
  [OptionTypes.Put, "Put"],
  [OptionTypes.Call, "Call"],
]);

export enum TypeCompoIndice {
  Action,
  Indice
}

export const TypeCompoIndiceMap = new Map<number, string>([
  [TypeCompoIndice.Action, "Action"],
  [TypeCompoIndice.Indice, "Indice"]
]);

export enum Statut {
  Ajout="A",
  Modification="M",
  Suppression="S"
}

export const StatutMap = new Map<string, string>([
  [Statut.Ajout, "Ajout"],
  [Statut.Modification, "Modification"],
  [Statut.Suppression, "Suppression"]
]);

export enum VALIDATION_STATUS
{
    NEW = 1,
    VERIFIED=2,
    CANCELED=3,
    MATURED=4,
    PENDING=5//en instance de modification après validation
}

export enum TypeTitreEnum {
  Action=1,
  Opcvm=2,
  Bond=3
}

export  enum AssetClassDividendeEnum {
  DROIT="DROIT",
  DIVIDENDE="DIVIDENDE",
  COUPON="COUPON"
}

