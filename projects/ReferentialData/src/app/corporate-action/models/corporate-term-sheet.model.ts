import { IModel } from 'src/app/core/models/model';

export class CorporateTermSheet implements IModel{
    ID : number
    RowVersion : number 
    CreatedOn : Date
    Isin : string
    InformationDocContent : Blob
    InformationDocName : string
}