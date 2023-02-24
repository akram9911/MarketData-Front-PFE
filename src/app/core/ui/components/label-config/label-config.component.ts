import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { forkJoin, Observable } from "rxjs";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
} from "../../helpers/notification-messages";
import { DialogResponseStatus } from "../../models/dialog-response.model";
import { PswCRUDComponent } from "../psw-crud/psw-crud.component";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { BaseModelComponent } from "./dialogs/model/model.component";
import { LabelConfigDto } from "./models/label-config-dto.config";
import { LabelConfig, BaseModel } from "./models/label-config.model";
import { LabelConfigService } from "./services/label-config.service";
import { BaseModelService } from "./services/model.service";

@Component({
  selector: "app-label-config",
  templateUrl: "./label-config.component.html",
  styleUrls: ["./label-config.component.scss"],
})
export class LabelConfigComponent extends PswCRUDComponent {
  configs: LabelConfig[] = [];
  path = "";
  modelPath = "";
  models: BaseModel[] = [];
  allData: LabelConfig[] = [];
  project = "";
  constructor(
    private labelService: LabelConfigService,
    private modelService: BaseModelService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Labels Configuration";
    this.displayedColumns = this.columns = [
      "DisplayName",
      "Name",
      "BaseModel",
      "Group",
      "IsChecked",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.route.data.subscribe((data) => {
      this.project = data.project;
      this.labelService.setAPIUrl(data.project);
      this.modelService.setAPIUrl(data.project);
      this.getAll();
      this.fillLists();
    });
  }

  fillLists(): void {
    this.modelService.GetAll().subscribe((res) => {
      this.models = res;
    });
  }

  filterConfigs(value): void {
    this.listData.data = this.allData
      .filter((x) => x.BaseModelId == value.value)
      .sort((a, b) => (a.ID > b.ID ? 0 : -1));
  }

  getAll(): void {
    super.getAll();
    this.labelService.GetAll().subscribe(
      (res) => {
        this.allData = res;
        this.listData = new MatTableDataSource(res);
      },
      (err) => {
        console.log(err);
        this.listData.data = [];
        this.isLoadingResults = false;
      },
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  Add() {
    super.Dialog(
      {
        path: this.path,
        modelPath: this.modelPath,
        project: this.project,
      },
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  Edit(model: LabelConfig) {
    super.Dialog(
      {
        path: this.path,
        modelPath: this.modelPath,
        element: model,
        project: this.project,
      },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  Model() {
    super.Dialog(
      { path: this.modelPath, project: this.project },
      BaseModelComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  BOND_FIELDNAMES = [
    "Depositaire.ShortName",
"IsTaxExemption",
"FaceValueDate",
"DelistingDate",
"CurrentFaceValue",
"IssueYield",
"CapitalizationRouding",
"YieldRounding",
"NominalDecimalCount",
"RedemptionPrice",
"RiskPremium",
"LongName",
"LastCouponDate",
"DateReglement",
"IsSubordonne",
"IsDelisted",
"IsIndex",
"MarketType.ShortName",
"MaturityCode.ShortName",
"QuotationType.ShortName",
"RateType.ShortName",
"CouponRateRoundingMethod.ShortName",
"CapitalizationRoundingMethod.ShortName",
"YieldRoundingMethod.ShortName",
"PriceRoundingMethod.ShortName",
"AmortizationRoundingMethod.ShortName",
"RiskCategory.ShortName",
"YieldFormula.ShortName",
"QuantityType.ShortName",
"SecuritySector.ShortName",
"RateNature.ShortName",
"DateRollingConvention.ShortName",
"SecteurGestion.ShortName",
"QuotationNature.ShortName",
"RiskSecteur.ShortName",
"CusipCode",
"Ticker",
"Tick",
"CouponPaymentBusB",
"CouponPrepaidB",
"StartDate",
"SettleDays",
"Underlying",
"PrivatePlacement",
  ]

  EQUITIES_FIELDS = [/*
    "DividendFrequency.ShortName",
          "CurrentFaceValue",
          "CurrentFaceValueDate", */
          /* "IsPayDevidend", */
          /* "IsTaxExemption",
          "MaturityDate",
          "TradingSize",
          "IssuePrice",
          "IssueYield",
          "CusipCode",
          "LongName",
          "QuantityType.ShortName", */
          "Country.ShortName",
          "MaturityCode.ShortName",
          "ValidationStatus.ShortName",
          "MarketType.ShortName",
          "SocieteGestion.ShortName",
          "AssetSubClass.ShortName",
          "Tick",
          "LocalCode",
          "SecuritySector.ShortName",
          "SecteurGestion.ShortName",
          "RiskSector.ShortName",
          "IsSubordonne",
          "QuotationNature.ShortName",
          "IssueAmount",
          "SettleDays",
          "FacteurFlottant",
          "NombreTitreEmis",
          "CapitalisationGlobale",
          "CapitalisationCirculation",
          "Plafonnement"
  ]

  LoadLocalFiles() {
    const obs: Observable<any>[] = [];
    /* this.BOND_FIELDNAMES.map((g) => {
      obs.push(
        this.labelService.Add({
          Name: g,
          DisplayName: g,
          IsChecked: false,
          Group: 'Other',
          BaseModelId: 1,
        } as LabelConfigDto))
    }); */
    this.EQUITIES_FIELDS.map((g) => {
      obs.push(
        this.labelService.Add({
          Name: g,
          DisplayName: g,
          IsChecked: false,
          Group: 'Other',
          BaseModelId: 3,
        } as LabelConfigDto))
    });

    forkJoin(obs).subscribe((res) => {
      this.ShowNotification(`${res.length} Records created`);
    });

   /*  const obs: Observable<any>[] = [];
    TRANSACTIONCURVE_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 3,
          } as LabelConfigDto)
        );
      });
    });
    INTRADAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 4,
          } as LabelConfigDto)
        );
      });
    });
    INTRADAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 5,
          } as LabelConfigDto)
        );
      });
    });
    INTRADAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 6,
          } as LabelConfigDto)
        );
      });
    });
    INTRADAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 7,
          } as LabelConfigDto)
        );
      });
    });
    ENDOFDAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 8,
          } as LabelConfigDto)
        );
      });
    });
    ENDOFDAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 9,
          } as LabelConfigDto)
        );
      });
    });
    ENDOFDAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 10,
          } as LabelConfigDto)
        );
      });
    });
    ENDOFDAY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add({
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 11,
          } as LabelConfigDto)
        );
      });
    });

    forkJoin(obs).subscribe((res) => {
      this.ShowNotification(`${res.length} Records created`);
    }); */
  }

  Delete(config: LabelConfig) {
    this.labelService.Delete(config.ID).subscribe((res) => {
      this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
      this.getAll();
    });
  }
}
