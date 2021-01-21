export interface LabelConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  DisplayName: string;
  IsChecked: boolean;
  Group: string;
  ModelId: number;
  Model: Model;
}

export interface Model{
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
}
