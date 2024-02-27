import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  ImportEntityMap,
  ImportEntity,
  ImportCommonEntity,
  ImportCommonEntityMap,
} from "../models/entity-import.enum";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { DataService } from "../services/import-factory.service";

@Component({
  selector: "app-import",
  templateUrl: "./import.component.html",
  styleUrls: ["./import.component.scss"],
})
export class ImportComponent implements OnInit {
  isLoadingResults = false;
  tables = ImportEntityMap;

  selectedTable: ImportEntity = null;
  importEntity = ImportEntity;
  importCommonEntity = ImportCommonEntity;
  commonFLag = false;
  allowUpdate = false;

  files: any[] = [];
  uploadLoading = false;
  errors;
  rawErrors;

  constructor(
    private _importService: DataService,
    private _sss: SidebarStateService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
  }

  uploadedfiles(ev) {
    this.files = ev;
  }

  submit() {
    if (this.files.length > 0 && this.selectedTable != null) {
      this.errors = null;
      this.uploadLoading = true;
      if (!this.commonFLag) {
        this._importService
          .Upload(this.selectedTable, this.allowUpdate, this.files)
          .subscribe(
            (res) => {
              this.uploadLoading = false;
              this.snackbar.open(
                "The file has been imported successfully !",
                "Ok",
                {
                  duration: 5000,
                }
              );
            },
            (err) => {
              this.errors = err.message;
              this.rawErrors = err;
              this.uploadLoading = false;
            }
          );
      } else {
        this._importService
          .UploadCommon(this.selectedTable, this.allowUpdate, this.files)
          .subscribe(
            (res) => {
              this.uploadLoading = false;
              this.snackbar.open(
                "The file has been imported successfully !",
                "Ok",
                {
                  duration: 5000,
                }
              );
            },
            (err) => {
              this.errors = err.message;
              this.uploadLoading = false;
            }
          );
      }
    } else {
      if (this.selectedTable != null) {
        this.snackbar.open("Please select a table to import !", "Ok", {
          duration: 5000,
        });
      } else {
        this.snackbar.open("Please select a file to import !", "Ok", {
          duration: 5000,
        });
      }
    }
  }

  displayErrors() {
    let errs = [];
    Object.keys(
      this.errors[ImportEntityMap.get(this.selectedTable) + "Errors"]
    ).map((value) => {
      errs.push({
        field: value,
        value:
          this.errors[ImportEntityMap.get(this.selectedTable) + "Errors"][
            value
          ],
      });
    });
    return errs;
  }
}
