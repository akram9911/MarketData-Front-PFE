import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { IssuerSpreadService } from "../../../services/issuer-spread.service";
import { IssuerService } from "../../../services/issuer.service";

@Component({
  selector: "app-update",
  templateUrl: "./update.component.html",
  styleUrls: ["./update.component.scss"],
})
export class UpdateComponent implements OnInit {
  issuers = [];
  updateForm : FormGroup
  constructor(
    public dialogRef: MatDialogRef<UpdateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private issuerSpreadService: IssuerSpreadService,
    private issuerService: IssuerService
  ) {}

  ngOnInit(): void {}

  initForm() : void {

  }

  fillLists() {
    this.issuerService.GetAll().subscribe(
      (res) => {
        this.issuers = res;
      },
      (err) => {
        this.issuers = [];
      }
    );
  }
}
