import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import {
  ENDOFDAY_FIELDNAMES,
  INTRADAY_FIELDNAMES,
  TRANSACTIONCURVE_FIELDNAMES,
} from "projects/MarketData/src/app/common/fieldnames";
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
        project: this.route.data["projet"],
      },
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

  Edit(model: LabelConfig) {
    super.Dialog(
      {
        path: this.path,
        modelPath: this.modelPath,
        element: model,
        project: this.route.data["projet"],
      },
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
      { path: this.modelPath, project: this.route.data["projet"] },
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
    });
  }

  Delete(config: LabelConfig) {
    this.labelService.Delete(config.ID).subscribe((res) => {
      this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
      this.getAll();
    });
  }
}
