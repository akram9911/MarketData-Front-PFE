import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  ChangeDetectorRef,
} from "@angular/core";
import { BondAuditService } from "../../../services/audit/bond-audit.service";
import { BondAudit } from "../../../models/bond-audit.model";
import * as moment from "moment";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  columnsToBeDisplayed = [
    "BondAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
  ];
  dataSource: MatTableDataSource<BondAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondAuditService: BondAuditService
  ) {
    super();
  }

  ngOnInit() {
    this.listAudit();
  }

  displayedColumns() {
    const arr = Object.assign([], this.columnsToBeDisplayed);
    arr.push("Operations");
    return arr;
  }

  listAudit() {
    this._bondAuditService
      .GetAudit(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  Restore(element) {
    this._bondAuditService
      .Restore(this.data.ID, element.BondAuditID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.dialogRef.close(-1);
        }
      );
  }

  // TODO : REmove this to the CRUD Basic Component
  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }

  COLUMNS: string[] = [
    "BondAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "Isin",
    "Name",
    "FpctActif",
    "CurrencyID",
    "SectorID",
    "BondSubClassID",
    "AssetClassID",
    "FormID",
    "Quotation",
    "ExchangeID",
    "Guaranty",
    "Collateral",
    "IssuerID",
    "CentralizingAgentID",
    "GuarantorID",
    "SeniorityID",
    "IssueDate",
    "MaturityDate",
    "FaceValue",
    "SpreadAtIssueDate",
    "IssuedQuantity",
    "IssuedAmmount",
    "AmortizationRounding",
    "CouponRounding",
    "PriceRounding",
    "PaymentLag",
    "HasExDividend",
    "NumberExDvdDays",
    "DayCountID",
    "DateRollingID",
    "CalendarID",
    "AmortizationModeID",
    "AmortizationFrequencyID",
    "CouponFrequencyID",
    "IndexationRateId",
    "TenorID",
    "TypeOfPaymentLagDaysID",
    "TypeOfExDvdDaysID",
    "IsFloating",
    "CouponRate",
    "IsPerpetual",
    "IsCallable",
    "IsPuttable",
    "IsConvertible",
    "IsValid",
    "CountryID",
    "IssuePrice",
    "MaturityDateRollingID",
    "ReferenceDate",
    "InterestAdjustment",
    "IrregularCoupon",
    "AccruedDayCountID",
    "CouponMethod",
    "IsDematerialized",
    "FirstRedemptionDate",
    "InterestStartDate",
    "DepositaireID",
    "IsTaxExemption",
    "IsDiscounted",
    "FaceValueDate",
    "SettlementDate",
    "DelistingDate",
    "CurrentFaceValue",
    "IssueYield",
    "CapitalizationRouding",
    "YieldRounding",
    "NominalDecimalCount",
    "DecimalCount",
    "RedemptionPrice",
    "RiskPremium",
    "LongName",
    "PairRedemption",
    "LastCouponDate",
    "DateReglement",
    "IsSubordonne",
    "IsDelisted",
    "IsIndex",
    "InterestTypeID",
    "LegalStatusID",
    "MarketTypeID",
    "MaturityCodeID",
    "PriceQuotationModeID",
    "QuotationTypeID",
    "RateTypeID",
    "ReferenceRateTypeID",
    "CouponRateRoundingMethodID",
    "CapitalizationRoundingMethodID",
    "YieldRoundingMethodID",
    "PriceRoundingMethodID",
    "AmortizationRoundingMethodID",
    "RiskCategoryID",
    "YieldFormulaID",
    "QuantityTypeID",
  ];
}
