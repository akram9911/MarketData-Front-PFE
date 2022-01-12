export class SwapCurveType {
  ID: number;
  InstrumentConfigID: number;
  Curve: string;
  Currency: string;
  CurveTypeID: number;
  IsBasedOnCustomFixing: boolean;
  CustomFixingConfigID: number;
}

export const SWAP_CURVE_TYPES: SwapCurveType[] = [
  {
    ID: 1,
    InstrumentConfigID: 1,
    Curve: "Discounting",
    Currency: "MAD",
    CurveTypeID: 1,
    IsBasedOnCustomFixing: false,
    CustomFixingConfigID: null,
  },
  {
    ID: 2,
    InstrumentConfigID: 1,
    Curve: "Projection",
    Currency: "MAD",
    CurveTypeID: null,
    IsBasedOnCustomFixing: true,
    CustomFixingConfigID: 1,
  },
];
