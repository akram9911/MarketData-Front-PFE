import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_DELETED_ELEMENT } from "../../helpers/notification-messages";
import { DialogResponseStatus } from "../../models/dialog-response.model";
import { BasicCRUDComponent } from "../basic-crud/basic-crud.component";
import { AddComponent } from "./dialogs/add/add.component";
import { ModelComponent } from "./dialogs/model/model.component";
import { LabelConfig } from "./models/label-config.model";
import { LabelConfigService } from "./services/label-config.service";

@Component({
  selector: "app-label-config",
  templateUrl: "./label-config.component.html",
  styleUrls: ["./label-config.component.scss"],
})
export class LabelConfigComponent extends BasicCRUDComponent {
  configs: LabelConfig[] = [];
  path: string = "";
  modelPath: string = "";
  constructor(
    private labelService: LabelConfigService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Labels Configuration";
    this.displayedColumns = this.columns = [
      "Name",
      "DisplayName",
      "Model",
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
    });
  }

  getAll(): void {
    super.getAll();
    this.labelService.GetAll(this.path).subscribe(
      (res) => {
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

  Model() {
    super.Dialog(
      { path: this.modelPath },
      ModelComponent,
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

  Delete(config: LabelConfig) {
    this.labelService.Delete(this.path , config.ID).subscribe(res => {
      this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
      this.getAll();
    })
  }

}
