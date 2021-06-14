export interface LabelConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  DisplayName: string;
  IsChecked: boolean;
  Group: string;
  BaseModelId: number;
  BaseModel: BaseModel;
}

export interface BaseModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  Description: string;
}
