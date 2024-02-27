import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ConfirmationDialogComponent } from "src/app/core/ui/components/confirmation-dialog/confirmation-dialog.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { CommonComponent } from "./components/common/common.component";
import { PricingConfigurationService } from "./services/pricing-configuration.service";
import { UpdateConfigurationComponent } from "./wizards/update-configuration/update-configuration.component";

@Component({
  selector: "app-curve-config",
  templateUrl: "./curve-config.component.html",
  styleUrls: ["./curve-config.component.scss"],
})
export class CurveConfigComponent implements OnInit {
  isLoadingResults = false;
  configurations = [];

  displayColumns = [ "Name", "Desk", "Default", "Operations"];
  constructor(
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private configService: PricingConfigurationService
  ) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.isLoadingResults = true;
    this.configService.GetAll().subscribe(
      (res) => {
        this.configurations = res;
        this.isLoadingResults = false;
      },
      (err) => {
        this.configurations = [];
        this.isLoadingResults = false;
      }
    );
  }

  AddConfiguration(element = null, update = false) {
    this.dialog
      .open(UpdateConfigurationComponent, {
        data: { element, update },
        width: "95%",
        height: "95%",
        disableClose : true
      })
      .afterClosed()
      .subscribe((response) => {
        if(response.status === DialogResponseStatus.Success){
          this.getAll();
        }
      });
  }

  Delete(element) {
    this.dialog
      .open(DeleteComponent, {
        data: { service: this.configService, id: element.ID },
        width: "40%",
        disableClose : true
      })
      .afterClosed()
      .subscribe(() => {
        this.getAll();
      });
  }

  Activate(element) {
    this.dialog
    .open(ConfirmationDialogComponent, {
      data: {
        message: "Are you sure you want to activate this configuration ?",
      },
      disableClose: true,
    })
    .afterClosed()
    .subscribe((res) => {
      if (res) {
        this.configService.Activate(element.ID).subscribe(
          (res) => {
           this.getAll();
          },
          (err) => {
            // this.dialogRef.close({
            //   status: DialogResponseStatus.Error,
            //   message: err,
            // } as DialogResponse);
          }
        );
      }
    });
    // this.dialog
    //   .open(DeleteComponent, {
    //     data: { service: this.configService, id: element.ID },
    //     width: "40%",
    //     disableClose : true
    //   })
    //   .afterClosed()
    //   .subscribe(() => {
    //     this.getAll();
    //   });
  }

  OpenCommonConfiguration() : void {
    this.dialog.open(CommonComponent,{
      width : '70%',
      maxHeight : "80vh"
    })
  }
}
