import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DealHubType,
  DealService,
} from "../../../deals-hub/services/deal.service";
import { IamDeal } from "../../models/iamDeal.model";
import { IamDealService } from "../../services/iamDeal.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  errors;
  selectedIamDeal: IamDeal;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _iamDealService: IamDealService,
    private dealService: DealService
  ) {}

  ngOnInit() {
    if (this.data.source == "dealHub") {
      this.dealService
        .GetById(this.data.element.ID, DealHubType.Iam)
        .subscribe(
          (res) => {
            this.selectedIamDeal = res;
          },
          (err) => {
            // TODO
            this.errors = err;
          }
        );
    } else {
      this._iamDealService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedIamDeal = res;
        },
        (err) => {
          // TODO
        }
      );
    }
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
