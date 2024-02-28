import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DealHubType,
  DealService,
} from "../../../deals-hub/services/deal.service";
import { RepoDeal } from "../../models/repo.model";
import { RepoService } from "../../services/repo.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  errors;
  selectedRepo: RepoDeal;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _RepoDealService: RepoService,
    private dealService: DealService
  ) {}

  ngOnInit() {
    if (this.data.source == "dealHub") {
      this.dealService
        .GetById(this.data.element.ID, DealHubType.Repo)
        .subscribe(
          (res) => {
            this.selectedRepo = res;
          },
          (err) => {
            // TODO
            this.errors = err;
          }
        );
    } else {
      this._RepoDealService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedRepo = res;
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
