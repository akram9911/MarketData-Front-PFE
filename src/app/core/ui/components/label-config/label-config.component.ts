import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import {
  BONDS_DEALS_FIELDNAMES,
  EQUITIES_DEALS_FIELDNAMES,
  FXFORWARDS_DEALS_FIELDNAMES,
  FXSPOT_DEALS_FIELDNAMES,
  INTERBANK_DEALS_FIELDNAMES,
  REPO_DEALS_FIELDNAMES,
  SWAPLEG_DEALS_FIELDNAMES,
  SWAPSCEHDULE_DEALS_FIELDNAMES,
  SWAP_DEALS_FIELDNAMES,
} from "projects/Deals/src/app/common/fieldnames";
import { ENDOFDAY_FIELDNAMES, INTRADAY_FIELDNAMES, TRANSACTIONCURVE_FIELDNAMES } from "projects/MarketData/src/app/common/fieldnames";
import {
  BAMCURVE_FIELDNAMES,
  FUNDINGCURVE_FIELDNAMES,
  FXFORWARD_FIELDNAMES,
} from "projects/PricingData/src/app/common/fieldnames";
import { BONDCASHFLOW_FIELDNAMES, BONDCONVERTIBILITYOPTIONS_FIELDNAMES, BONDEUROPEANOPTIONS_FIELDNAMES, BONDS_FIELDNAMES, EQUITY_FIELDNAMES, OST_FIELDNAMES } from "projects/ReferentialData/src/app/common/fieldnames";
import { forkJoin, Observable } from "rxjs";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
} from "../../helpers/notification-messages";
import { DialogResponseStatus } from "../../models/dialog-response.model";
import { BasicCRUDComponent } from "../basic-crud/basic-crud.component";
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
export class LabelConfigComponent extends BasicCRUDComponent {
  configs: LabelConfig[] = [];
  path: string = "";
  modelPath: string = "";
  models: BaseModel[] = [];
  allData: LabelConfig[] = [];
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
      this.path = data.path;
      this.modelPath = data.modelPath;
      this.getAll();
      this.fillLists();
    });
  }

  fillLists(): void {
    this.modelService.GetAll(this.modelPath).subscribe((res) => {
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
    this.labelService.GetAll(this.path).subscribe(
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
      { path: this.path, modelPath: this.modelPath },
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  Edit(model : LabelConfig) {
    super.Dialog(
      { path: this.path, modelPath: this.modelPath, element : model },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  Model() {
    super.Dialog(
      { path: this.modelPath },
      BaseModelComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  LoadLocalFiles() {
    let obs: Observable<any>[] = [];
   /*  BAMCURVE_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 1,
          } as LabelConfigDto)
        );
      });
    });
    FXFORWARD_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId: 2,
          } as LabelConfigDto)
        );
      });
    });

    for (let index = 3; index < 8; index++) {
      FUNDINGCURVE_FIELDNAMES.map((g) => {
        g.Fields.map((f) => {
          obs.push(
            this.labelService.Add(this.path, {
              Name: f.FieldName,
              DisplayName: f.Label,
              IsChecked: f.IsChecked,
              Group: g.Label,
              BaseModelId: index,
            } as LabelConfigDto)
          );
        });
      });
    } */

  BONDS_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:1,
          } as LabelConfigDto)
        );
      });
    });

    BONDCASHFLOW_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:4,
          } as LabelConfigDto)
        );
      });
    });

    BONDCONVERTIBILITYOPTIONS_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:5,
          } as LabelConfigDto)
        );
      });
    });
    BONDEUROPEANOPTIONS_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:6,
          } as LabelConfigDto)
        );
      });
    });
    OST_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:2,
          } as LabelConfigDto)
        );
      });
    });
    EQUITY_FIELDNAMES.map((g) => {
      g.Fields.map((f) => {
        obs.push(
          this.labelService.Add(this.path, {
            Name: f.FieldName,
            DisplayName: f.Label,
            IsChecked: f.IsChecked,
            Group: g.Label,
            BaseModelId:3,
          } as LabelConfigDto)
        );
      });
    });



    forkJoin(obs).subscribe((res) => {
      this.ShowNotification(`${res.length} Records created`);
    });
  }

  Delete(config: LabelConfig) {
    this.labelService.Delete(this.path, config.ID).subscribe((res) => {
      this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
      this.getAll();
    });
  }
}
