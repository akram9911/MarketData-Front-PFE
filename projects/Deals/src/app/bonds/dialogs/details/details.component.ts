import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BondService } from "../../services/bond.service";
import { Bond } from "../../models/bond.model";
import { HomeService } from "../../../home/services/home.service";
import { Validation } from "../../../common/validation.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedBond: Bond;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondService: BondService,
    private _homeService: HomeService
  ) {}

  ngOnInit() {
    if (this.data.source == "home") {
      this._homeService
        .GetByKplusId(this.data.element.KplusId, "BondDeal")
        .subscribe(
          (res) => {
            this.selectedBond = res;
          },
          (err) => {}
        );
    } else {
      this._bondService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedBond = res;
        },
        (err) => {
          // TODO
        }
      );
    }
    console.log(this.data);
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
