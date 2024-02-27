import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { TicketType } from "../../models/ticketType.model";
import { TicketTypeService } from "../../services/ticketType.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: TicketType = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ticketTypeService: TicketTypeService
  ) {}

  ngOnInit() {
    this.d = new TicketType();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this.d.DisplayName = this.d.Name;
    this._ticketTypeService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
