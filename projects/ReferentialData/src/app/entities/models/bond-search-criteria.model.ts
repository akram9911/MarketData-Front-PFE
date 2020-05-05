import { BondDto } from './bond-dto.model';

export class BondSearchCriteria{
    StartMaturityDate: Date;
    EndMaturityDate: Date;
    CreatedOnStart: Date;
    CreatedOnEnd: Date;
    IsFloating: boolean;
    IsCallable: boolean;
    IsPuttable: boolean;
    IsPerpetual: boolean;
    IsConvertible: boolean;
    IsValid: boolean;
    Bond: BondDto;

    constructor(){
        this.Bond = new BondDto()
    }
}