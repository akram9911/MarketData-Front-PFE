import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { TicketType } from "../../models/ticketType.model";
import { TicketTypeService } from "../../services/ticketType.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  d: TicketType;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ticketTypeService: TicketTypeService
  ) {}

  ngOnInit() {
    this._ticketTypeService.GetById(this.data.element.ID).subscribe((res) => {
      this.d = res;
    });
  }

  Delete() {
    this._ticketTypeService.Delete(this.d.ID).subscribe(
      (x) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
