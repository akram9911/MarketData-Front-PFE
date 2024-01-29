import { CurveMaturity } from "../../components/common/enums/curve-maturity.enum";

export class EuroBond {
        ID: number;
        RowVersion: number;
        CreatedOn: Date;

        Isin: string;
        Name: string;
        CouponRate: number;
        MaturityDate: Date;
        IssuedAmount: number;
        CurveMaturity? : CurveMaturity;
    }