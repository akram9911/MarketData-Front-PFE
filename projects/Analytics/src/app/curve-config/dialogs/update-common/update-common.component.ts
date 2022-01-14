import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ConfigService } from "../../services/config.service";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";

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
    private configService: ConfigService,
    private folderService: CurveConfigFolderService
  ) {}

  ngOnInit(): void {
    this.name = this.data?.element.Name || "";
  }

  submit(): void {
    let obs;
    if (this.data.type === "Desk") {
      if (this.data.update) {
        obs = this.deskService.Edit({ Name: this.name }, this.data.element.ID);
      } else {
        obs = this.deskService.Add({ Name: this.name });
      }
    } else if (this.data.type == "Configuration") {
      if (this.data.update) {
        obs = this.configService.Edit(
          { Name: this.name },
          this.data.element.ID
        );
      } else {
        obs = this.configService.Add({ Name: this.name });
      }
    } else if (this.data.type == "Folder") {
      if (this.data.update) {
        obs = this.folderService.Edit(
          { Name: this.name },
          this.data.element.ID
        );
      } else {
        obs = this.folderService.Add({ Name: this.name });
      }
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

  onNoClick(): void {
    this.dialogRef.close();
  }
}
