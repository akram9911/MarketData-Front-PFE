import { IModel } from 'src/app/core/models/model';

export class Claim implements IModel{
  Id : number
  RowVersion : number
  CreatedOn : Date
  Name : string
}


export class ClaimOperation extends Claim { }
export class ClaimProject extends Claim { }
export class ClaimArea extends Claim { }
