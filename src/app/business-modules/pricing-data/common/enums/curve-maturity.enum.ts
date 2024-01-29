export enum CurveMaturity
    {
        ShortTerm = 1,
        LongTerm
    }

    export const CurveMaturityMap = new Map<number, string>([        
        [CurveMaturity.ShortTerm, "ShortTerm"],
        [CurveMaturity.LongTerm, "LongTerm"]
      ]);
