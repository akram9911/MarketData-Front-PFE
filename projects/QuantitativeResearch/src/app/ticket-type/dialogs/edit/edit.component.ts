import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { TicketType } from "../../models/ticketType.model";
import { TicketTypeService } from "../../services/ticketType.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  d: TicketType;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ticketTypeService: TicketTypeService
  ) {}

  ngOnInit() {
    this.d = new TicketType();
    this._ticketTypeService.GetById(this.data.element.ID).subscribe((res) => {
      this.d = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._ticketTypeService.Update(this.d.ID, this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }
}
