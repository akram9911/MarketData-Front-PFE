export class OpcvmDto {
    Isin: string;
    ValueDate: string;
    Value: number;

    public constructor(init?: Partial<OpcvmDto>) {
        Object.assign(this, init);
    }
}

