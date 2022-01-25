import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Observable } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ConfigService } from "../../../../services/config.service";
import { CurveConfigFolderService } from "../../../../services/curve-config-folder.service";
import { DeskService } from "../../../../services/desk.service";
import {
  Instrument,
  InstrumentConfiguration,
} from "../../models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../services/instrument-configuration.service";

@Component({
  selector: "app-add-instrument-config",
  templateUrl: "./add-instrument-config.component.html",
  styleUrls: ["./add-instrument-config.component.scss"],
})
export class AddInstrumentConfigComponent implements OnInit {
  addForm: FormGroup;
  errors;

  desks = [];
  configs = [];
  folders = [];
  instruments = Instrument;
  constructor(
    public dialogRef: MatDialogRef<AddInstrumentConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private deskService: DeskService,
    private configService: ConfigService,
    private folderService: CurveConfigFolderService,
    private instrumentConfigService: InstrumentConfigurationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Name: [this.data.element?.Name || ""],
      FolderID: [this.data.element?.FolderID],
      DeskID: [this.data.element?.DeskID],
      Instrument: [this.data.element?.Instrument],
      ConfigID: [this.data.element?.ConfigID],
      IsDefault: [this.data.element?.IsDefault || false],
    });
  }

  fillLists(): void {
    this.deskService.GetAll().subscribe(
      (res) => (this.desks = res),
      (err) => (this.errors = err)
    );
    this.configService.GetAll().subscribe(
      (res) => (this.configs = res),
      (err) => (this.errors = err)
    );
    this.folderService.GetAll().subscribe(
      (res) => (this.folders = res),
      (err) => (this.errors = err)
    );
  }

  submit(): void {
    if (this.addForm.valid) {
      let obs: Observable<InstrumentConfiguration>;
      if (this.data.update) {
        obs = this.instrumentConfigService.Update(
          this.data.element.ID,
          this.addForm.value
        );
      } else {
        obs = this.instrumentConfigService.Add(this.addForm.value);
      }

      obs.subscribe(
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

  onNoClick(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    });
  }
}
