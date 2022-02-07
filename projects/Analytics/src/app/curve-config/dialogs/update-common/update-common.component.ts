import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { PricingConfigurationService } from "../../services/pricing-configuration.service";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";
import { FixingService } from "../../services/fixing.service";

@Component({
  selector: "app-update-common",
  templateUrl: "./update-common.component.html",
  styleUrls: ["./update-common.component.scss"],
})
export class UpdateCommonComponent implements OnInit {
  errors;
  name;
  constructor(
    public dialogRef: MatDialogRef<UpdateCommonComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private deskService: DeskService,
    private configService: PricingConfigurationService,
    private folderService: CurveConfigFolderService,
    private fixingService: FixingService
  ) {}

  ngOnInit(): void {
    this.name = this.data?.element.Name || "";
  }

  submit(): void {
    let obs;
    let service;
    switch (this.data.type) {
      case "Desk":
        service = this.deskService;
        break;
      case "Folder":
        service = this.folderService;
        break;
      case "Configuration":
        service = this.configService;
        break;
      case "Fixing":
        service = this.fixingService;
        break;
    }
    if (service) {
      if (this.data.update) {
        obs = service.Edit({ Name: this.name }, this.data.element.ID);
      } else {
        obs = service.Add({ Name: this.name });
      }
      obs.subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
