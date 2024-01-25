import { IModel } from "src/app/core/models/model";
import { Indexation } from "../../common/models/common-models.model";
import { Tenor } from "../../components/Tenors/models/tenor.model";

export class IndexationTenor implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  IndexationID: number;
  Indexation : Indexation;
  TenorID: number;
  Tenor : Tenor;

  public constructor(indexationID?: number, tenorID?: number) {
    this.IndexationID = indexationID || null;
    this.TenorID = tenorID || null;
  }
}
