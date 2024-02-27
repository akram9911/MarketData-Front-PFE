import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DeploymentEnvironment } from "../../models/deployment-environment.model";
import { DeploymentEnvironmentService } from "../../services/deployment-environment.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  config: DeploymentEnvironment;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private envService: DeploymentEnvironmentService
  ) {}

  ngOnInit(): void {
    console.log(this.data);
    this.envService.GetById(this.data.Id).subscribe((res) => {
      this.config = res;
    });
  }
}
