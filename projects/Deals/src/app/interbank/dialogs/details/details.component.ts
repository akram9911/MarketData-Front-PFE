import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { IamDeal } from "../../models/iamDeal.model";
import { IamDealService } from "../../services/iamDeal.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedIamDeal: IamDeal;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _iamDealService: IamDealService
  ) {}

  ngOnInit() {
    this._iamDealService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.selectedIamDeal = res;
      },
      (err) => {
        // TODO
      }
    );
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
