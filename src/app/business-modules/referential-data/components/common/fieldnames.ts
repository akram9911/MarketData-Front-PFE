export const BONDS_FIELDNAMES = [
  {
    Label: "Général",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      { FieldName: "Isin", Label: "Isin", IsChecked: true },
      { FieldName: "Name", Label: "Name", IsChecked: true },
      { FieldName: "AssetClass.ShortName", Label: "AssetClass" },
      { FieldName: "BondSubClass.ShortName", Label: "BondSubClass" },
      { FieldName: "FpctActif", Label: "FpctActif" },
      { FieldName: "Issuer.ShortName", Label: "Issuer", IsChecked: true },
      { FieldName: "Currency.ShortName", Label: "Currency", IsChecked: true },
      { FieldName: "Sector.ShortName", Label: "Sector" },
      { FieldName: "Form.ShortName", Label: "Form" },
      { FieldName: "Quotation", Label: "Quotation" },
      { FieldName: "Exchange.ShortName", Label: "Exchange" },
      { FieldName: "Seniority.ShortName", Label: "Seniority" },
      { FieldName: "Guaranty", Label: "Guaranty" },
      { FieldName: "Guarantor.ShortName", Label: "Guarantor" },
      { FieldName: "Collateral", Label: "Collateral" },
      {
        FieldName: "CentralizingAgent.ShortName",
        Label: "CentralizingAgent",
        IsChecked: true,
      },
      { FieldName: "IsDematerialized", Label: "IsDematerialized" },
      { FieldName: "IsValid", Label: "IsValid", IsChecked: true },
    ],
  },
  {
    Label: "Emission",
    Fields: [
      { FieldName: "IssueDate", Label: "IssueDate", IsChecked: true },
      { FieldName: "MaturityDate", Label: "MaturityDate", IsChecked: true },
      { FieldName: "IsPerpetual", Label: "IsPerpetual" },
      { FieldName: "FaceValue", Label: "FaceValue" },
      { FieldName: "IssuedQuantity", Label: "IssuedQuantity" },
      { FieldName: "IssuedAmmount", Label: "IssuedAmmount", IsChecked: true },
      { FieldName: "SpreadAtIssueDate", Label: "SpreadAtIssueDate" },
      { FieldName: "IssuePrice", Label: "IssuePrice" },
      { FieldName: "Country.ShortName", Label: "Country" },
    ],
  },
  {
    Label: "Coupon",
    Fields: [
      {
        FieldName: "CouponFrequency.ShortName",
        Label: "CouponFrequency",
        IsChecked: true,
      },
      { FieldName: "CouponRate", Label: "CouponRate" },
      { FieldName: "IsFloating", Label: "IsFloating" },
      { FieldName: "InterestAdjustment", Label: "InterestAdjustment" },
      { FieldName: "ReferenceDate", Label: "ReferenceDate" },
      { FieldName: "IrregularCoupon", Label: "IrregularCoupon" },
      { FieldName: "InterestStartDate", Label: "InterestStartDate" },
      { FieldName: "CouponMethod", Label: "CouponMethod" },
      { FieldName: "AmortizationMode.ShortName", Label: "AmortizationMode" },
      {
        FieldName: "AmortizationFrequency.ShortName",
        Label: "AmortizationFrequency",
      },
      { FieldName: "FirstRedemptionDate", Label: "FirstRedemptionDate" },
    ],
  },
  {
    Label: "Conventions",
    Fields: [
      { FieldName: "Calendar.ShortName", Label: "Calendar", IsChecked: true },
      {
        FieldName: "MaturityDateRolling.ShortName",
        Label: "MaturityDateRolling",
      },
      { FieldName: "DateRolling.ShortName", Label: "DateRolling" },
      { FieldName: "DayCount.ShortName", Label: "DayCount" },
      { FieldName: "AccruedDayCount.ShortName", Label: "AccruedDayCount" },
      { FieldName: "CouponRounding", Label: "CouponRounding", IsChecked: true },
      {
        FieldName: "AccruedRounding",
        Label: "AccruedRounding",
        IsChecked: true,
      },
      { FieldName: "AmortizationRounding", Label: "AmortizationRounding" },
      { FieldName: "PriceRounding", Label: "PriceRounding" },
      { FieldName: "HasExDividend", Label: "HasExDividend" },
      { FieldName: "NumberExDvdDays", Label: "NumberExDvdDays" },
      { FieldName: "TypeOfExDvdDays.ShortName", Label: "TypeOfExDvdDays" },
      { FieldName: "PaymentLag", Label: "PaymentLag" },
      {
        FieldName: "TypeOfPaymentLagDays.ShortName",
        Label: "TypeOfPaymentLagDays",
      },
    ],
  },
  {
    Label: "Optionalité",
    Fields: [
      { FieldName: "IsCallable", Label: "IsCallable", IsChecked: true },
      { FieldName: "IsPuttable", Label: "IsPuttable", IsChecked: true },
    ],
  },
  {
    Label: "Convertibilité",
    Fields: [
      { FieldName: "IsConvertible", Label: "IsConvertible", IsChecked: true },
    ],
  },
];

export const BONDCASHFLOW_FIELDNAMES = [
  {
    Label: "Cashflow",
    Fields: [
      { FieldName: "Bond.Isin", Label: "Isin", IsChecked: true },
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      {
        FieldName: "RemainingNominal",
        Label: "RemainingNominal",
        IsChecked: true,
      },
      {
        FieldName: "ReimbursedNominal",
        Label: "ReimbursedNominal",
        IsChecked: true,
      },
      { FieldName: "FixStart", Label: "FixStart" },
      { FieldName: "FixEnd", Label: "FixEnd" },
      {
        FieldName: "IndexationRate.ShortName",
        Label: "IndexationRate",
        IsChecked: true,
      },
      { FieldName: "Floor", Label: "Floor", IsChecked: true },
      { FieldName: "Cap", Label: "Cap", IsChecked: true },
      { FieldName: "AdditiveMargin", Label: "AdditiveMargin", IsChecked: true },
      {
        FieldName: "MultiplicativeMargin",
        Label: "MultiplicativeMargin",
        IsChecked: true,
      },
      { FieldName: "PeriodStart", Label: "PeriodStart" },
      { FieldName: "PeriodEnd", Label: "PeriodEnd" },
      { FieldName: "EffectiveRate", Label: "EffectiveRate" },
      { FieldName: "InterestCashFlow", Label: "InterestCashFlow" },
      { FieldName: "RedemptionCashFlow", Label: "RedemptionCashFlow" },
      { FieldName: "PaymentDate", Label: "PaymentDate" },
      { FieldName: "Mode.ShortName", Label: "Mode" },
      { FieldName: "BondID", Label: "BondID", IsChecked: true },
      { FieldName: "ResetFrequency.ShortName", Label: "ResetFrequency" },
      { FieldName: "TotalCashFlow", Label: "TotalCashFlow" },
    ],
  },
];

export const BONDCONVERTIBILITYOPTIONS_FIELDNAMES = [
  {
    Label: "Convertibility Options",
    Fields: [
      { FieldName: "Bond.Isin", Label: "Isin", IsChecked: true },
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      { FieldName: "StartDate", Label: "StartDate" },
      { FieldName: "EndDate", Label: "EndDate" },
      {
        FieldName: "ConvertedSecurityAssetClass.ShortName",
        Label: "ConvertedSecurityAssetClass",
        IsChecked: true,
      },
      {
        FieldName: "ConvertedSecurityIsin",
        Label: "ConvertedSecurityIsin",
        IsChecked: true,
      },
      {
        FieldName: "ConversionRatio",
        Label: "ConversionRatio",
        IsChecked: true,
      },
      {
        FieldName: "ConversionFrequency.ShortName",
        Label: "ConversionFrequency",
        IsChecked: true,
      },
      {
        FieldName: "DateRolling.ShortName",
        Label: "DateRolling",
        IsChecked: true,
      },
      { FieldName: "ConversionType.ShortName", Label: "ConversionType" },
      { FieldName: "Settlement.ShortName", Label: "Settlement" },
      {
        FieldName: "NotificationPeriod",
        Label: "NotificationPeriod",
        IsChecked: true,
      },
      {
        FieldName: "AccruedOnConversion",
        Label: "AccruedOnConversion",
        IsChecked: true,
      },
      { FieldName: "DayType.ShortName", Label: "DayType", IsChecked: true },
      { FieldName: "BondID", Label: "BondID", IsChecked: true },
    ],
  },
];

export const BONDEUROPEANOPTIONS_FIELDNAMES = [
  {
    Label: "European Options",
    Fields: [
      { FieldName: "Bond.Isin", Label: "Isin", IsChecked: true },
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      { FieldName: "StartDate", Label: "StartDate", IsChecked: true },
      { FieldName: "EndDate", Label: "EndDate", IsChecked: true },
      { FieldName: "Strike", Label: "Strike", IsChecked: true },
      {
        FieldName: "OptionFrequency.ShortName",
        Label: "OptionFrequency",
        IsChecked: true,
      },
      {
        FieldName: "DateRolling.ShortName",
        Label: "DateRolling",
        IsChecked: true,
      },
      { FieldName: "OptionStyle.ShortName", Label: "OptionStyle" },
      { FieldName: "OptionType", Label: "OptionType", IsChecked: true },
      { FieldName: "DayType.ShortName", Label: "DayType" },
      { FieldName: "NotificationPeriod", Label: "NotificationPeriod" },
      { FieldName: "BondID", Label: "BondID" },
    ],
  },
];

export const EQUITY_FIELDNAMES = [
  {
    Label: "Général",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      { FieldName: "Isin", Label: "Isin", IsChecked: true },
      { FieldName: "Ticker", Label: "Ticker", IsChecked: true },
      { FieldName: "Description", Label: "Description", IsChecked: true },
      {
        FieldName: "AssetClass.ShortName",
        Label: "AssetClass",
        IsChecked: true,
      },
      { FieldName: "EquityClass.ShortName", Label: "EquityClass" },
      { FieldName: "EquityType.ShortName", Label: "EquityType" },
      { FieldName: "Sector.ShortName", Label: "Sector" },
      { FieldName: "Issuer.ShortName", Label: "Issuer", IsChecked: true },
      { FieldName: "Currency.ShortName", Label: "Currency", IsChecked: true },
      { FieldName: "CentralizingAgent.ShortName", Label: "CentralizingAgent" },
      { FieldName: "Form.ShortName", Label: "Form" },
      { FieldName: "IsDematerialized", Label: "IsDematerialized" },
    ],
  },
  {
    Label: "Emission",
    Fields: [
      {
        FieldName: "IntroductionDate",
        Label: "IntroductionDate",
        IsChecked: true,
      },
      { FieldName: "FirstQuotationDate", Label: "FirstQuotationDate" },
      { FieldName: "InitialFaceValue", Label: "InitialFaceValue" },
      { FieldName: "InitialNumberOfShares", Label: "InitialNumberOfShares" },
      { FieldName: "EntitlementDate", Label: "EntitlementDate" },
    ],
  },
  {
    Label: "Cotation",
    Fields: [
      { FieldName: "Quotation", Label: "Quotation", IsChecked: true },
      {
        FieldName: "QuotationMode.ShortName",
        Label: "QuotationMode",
        IsChecked: true,
      },
      {
        FieldName: "StockExchange.ShortName",
        Label: "StockExchange",
        IsChecked: true,
      },
      { FieldName: "IsDelisted", Label: "IsDelisted" },
      { FieldName: "DelistingDate", Label: "DelistingDate" },
    ],
  },
  {
    Label: "Autre",
    Fields: [
      { FieldName: "DividendFrequency.ShortName", Label: "DividendFrequency" },
      { FieldName: "CurrentFaceValue", Label: "CurrentFaceValue" },
      { FieldName: "CurrentFaceValueDate", Label: "CurrentFaceValueDate" },
    ],
  },
];

export const OST_FIELDNAMES = [
  {
    Label: "Général",
    Fields: [
      { FieldName: "ID", Label: "ID", IsChecked: true },
      { FieldName: "RowVersion", Label: "RowVersion" },
      { FieldName: "CreatedOn", Label: "CreatedOn" },
      { FieldName: "SwiftCode.ShortName", Label: "SwiftCode", IsChecked: true },
      {
        FieldName: "CorpActionType.ShortName",
        Label: "CorpActionType",
        IsChecked: true,
      },
      { FieldName: "UnderlyingSecurityIsin", Label: "UnderlyingSecurityIsin" },
      { FieldName: "Currency.ShortName", Label: "Currency", IsChecked: true },
      { FieldName: "MarketCode", Label: "MarketCode" },
      {
        FieldName: "CentralizingAgent.ShortName",
        Label: "CentralizingAgent",
        IsChecked: true,
      },
    ],
  },
  {
    Label: "Dates",
    Fields: [
      { FieldName: "RecordDate", Label: "RecordDate", IsChecked: true },
      { FieldName: "ExDate", Label: "ExDate" },
      { FieldName: "PaymentDate", Label: "PaymentDate", IsChecked: true },
      { FieldName: "OptionPeriodStart", Label: "OptionPeriodStart" },
      { FieldName: "OptionPeriodEnd", Label: "OptionPeriodEnd" },
      { FieldName: "LastTradingDate", Label: "LastTradingDate" },
    ],
  },
  {
    Label: "Prix/Ratio/Changement",
    Fields: [
      { FieldName: "NewIsin", Label: "NewIsin", IsChecked: true },
      { FieldName: "ParityIn", Label: "ParityIn" },
      { FieldName: "ParityOut", Label: "ParityOut" },
      { FieldName: "Price", Label: "Price" },
      { FieldName: "OldName", Label: "OldName", IsChecked: true },
      { FieldName: "NewName", Label: "NewName", IsChecked: true },
    ],
  },
];
