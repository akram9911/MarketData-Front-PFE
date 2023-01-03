export enum Compounding {
  CC_MONETARY = 1,
  CC_ACTUARIAL,
  CC_CONTINUOUS,
}

export const CompoundingMap = new Map<number, string>([
  [Compounding.CC_MONETARY, "CC_MONETARY"],
  [Compounding.CC_ACTUARIAL, "CC_ACTUARIAL"],
  [Compounding.CC_CONTINUOUS, "CC_CONTINUOUS"],
]);
