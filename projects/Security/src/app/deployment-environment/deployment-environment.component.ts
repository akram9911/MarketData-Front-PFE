import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeploymentEnvironmentService } from "./services/deployment-environment.service";
import { DeploymentEnvironment } from "./models/deployment-environment.model";
import { PlatformEnvironmentEndpointService } from "./services/platform-environment-endpoint.service";
import { forkJoin } from "rxjs";

@Component({
  selector: "app-deployment-environment",
  templateUrl: "./deployment-environment.component.html",
  styleUrls: ["./deployment-environment.component.scss"],
})
export class DeploymentEnvironmentComponent extends PswCRUDComponent {
  constructor(
    private depService: DeploymentEnvironmentService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    private endpointService: PlatformEnvironmentEndpointService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Deployment Environments";
    this.displayedColumns = this.columns = ["Name", "ShortName", "Operations"];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getAll();
  }

  getAll(): void {
    super.getAll();
    this.depService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
      },
      (err) => {
        console.log(err);
      },
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  Export() {}

  Add() {
    super.Dialog(
      {},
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
      "80%"
    );
  }

  Details(model) {
    super.Dialog(model, DetailsComponent, (result) => {}, "60%");
  }

  Edit(model) {
    super.Dialog(
      model,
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
      "80%"
    );
  }

  Duplicate(model: DeploymentEnvironment) {
    const copy = { ...model };
    copy.Name += " (copy)";
    copy.ShortName += " (copy)";

    this.depService
      .Add({ ShortName: copy.ShortName, Name: copy.Name })
      .subscribe(
        (res) => {
          let obs = [];
          copy.PlatformEnvironmentEndPoints.forEach((element) => {
            obs.push(
              this.endpointService.Add({
                PlatformEnvironmentId: res.Id,
                UrlEndPoint: element.UrlEndPoint.trim(),
                ProjectId: element.ProjectId,
              })
            );
          });

          forkJoin(obs).subscribe(
            (res) => {
              this.ShowNotification(
                "Deployment environment duplicated successfully! "
              );
            },
            (err) => {
              this.ShowNotification(err);
            }
          );
        },
        (err) => {
          this.ShowNotification(err);
        }
      );
  }

  Delete(model) {
    super.Dialog(
      {
        id: model.Id,
        service: this.depService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(result.message);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
