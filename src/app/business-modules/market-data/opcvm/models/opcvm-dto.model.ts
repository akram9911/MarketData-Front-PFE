export class OpcvmDto {
    Isin: string;
    ValueDate: string;
    Value: number;
    Funds: number;
    Sensitivity: number;
    Source: string;

    public constructor(init?: Partial<OpcvmDto>) {
        Object.assign(this, init);
    }
}

