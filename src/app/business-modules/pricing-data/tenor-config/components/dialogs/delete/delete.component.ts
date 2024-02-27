import { Component, OnInit, Inject } from "@angular/core";
import { TenorConfigService } from "../../../services/tenorconfig.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorConfigService
  ) {}

  ngOnInit() {}

  Delete() {
    // Call to the service
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
