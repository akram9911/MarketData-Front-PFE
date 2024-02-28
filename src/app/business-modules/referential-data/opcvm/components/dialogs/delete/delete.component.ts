import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { forkJoin, Observable, of } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { OpcvmComposition } from "../../../models/opcvm.model";
import { OpcvmService } from "../../../services/opcvm.service";
import { OpcvmCompositionService } from "../../../services/opcvm-composition.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  errors;
  deleteAttached = false;

  opcvmCompositions: OpcvmComposition[] = [];

  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService,
  ) {}

  ngOnInit() {
    this._opcvmCompositionService.GetByOpcvmId(this.data.ID).subscribe((res) => {
      this.opcvmCompositions = res
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  delete() {
    if (this.deleteAttached) {
      const obs: Observable<any>[] = [];
      this.opcvmCompositions.map((x) => {
        obs.push(this._opcvmCompositionService.Delete(x.ID));
      });

      obs.push(of(1)); // cheating tip, see add dialog (Validate)

      forkJoin(obs).subscribe(
        (res) => {
          this._opcvmService.Delete(this.data.ID).subscribe(
            (res) => {
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              } as DialogResponse);
            },
            (err) => {
              this.errors = err;
            }
          );
        },
        (err) => {
          this.errors = err;
        }
      );
    } else {
      this._opcvmService.Delete(this.data.ID).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }
}
