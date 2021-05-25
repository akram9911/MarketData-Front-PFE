export const FXFORWARD_FIELDNAMES = [
  {
    Label: "FxForward",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: false },
      { FieldName: "RowVersion", Label: "RowVersion", IsChecked: false },
      { FieldName: "CreatedOn", Label: "CreatedOn", IsChecked: false },
      { FieldName: "TradeDate", Label: "TradeDate", IsChecked: true },
      { FieldName: "MaturityDate", Label: "MaturityDate", IsChecked: true },
      { FieldName: "Rate", Label: "Rate", IsChecked: true },
      { FieldName: "CCY1", Label: "CCY1", IsChecked: true },
      { FieldName: "CCY2", Label: "CCY2", IsChecked: true },
    ],
  },
];

export const BAMCURVE_FIELDNAMES = [
  {
    Label: "Bam Curve",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: false },
      { FieldName: "RowVersion", Label: "RowVersion", IsChecked: false },
      { FieldName: "CreatedOn", Label: "CreatedOn", IsChecked: false },
      { FieldName: "TradeDate", Label: "TradeDate", IsChecked: true },
      { FieldName: "MaturityDate", Label: "MaturityDate", IsChecked: true },
      { FieldName: "Rate", Label: "Rate", IsChecked: true },
    ],
  },
];


export const FUNDINGCURVE_FIELDNAMES = [
  {
    Label: "Funding Curve",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: false },
      { FieldName: "RowVersion", Label: "RowVersion", IsChecked: false },
      { FieldName: "CreatedOn", Label: "CreatedOn", IsChecked: false },
      { FieldName: "TradeDate", Label: "TradeDate", IsChecked: true },
      { FieldName: "MaturityDate", Label: "MaturityDate", IsChecked: true },
      { FieldName: "Rate", Label: "Rate", IsChecked: true },
      { FieldName: "DiscountFactor", Label: "DiscountFactor", IsChecked: true },
    ],
  },
];
