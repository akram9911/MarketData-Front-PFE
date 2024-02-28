import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BasicServiceFactory, BasicTypes } from "../../../services/basic-factory";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  basicTypes = BasicTypes;
  tenors = '';
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    if(this.data.type == this.basicTypes.Indexations)
    {
      this.tenors = '';
      this.data.tenors.map((tenor) => {
        if (this.tenors != '')
        {
          this.tenors = this.tenors.concat(', ', tenor.Name)
        }
        else
        {
          this.tenors = this.tenors.concat('', tenor.Name)
        }
     });
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
