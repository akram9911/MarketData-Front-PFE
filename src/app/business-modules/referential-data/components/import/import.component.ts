import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  ImportEntityMap,
  ImportEntity,
  ImportCommonEntity,
  ImportCommonEntityMap,
} from "./models/entity-import.enum";
import { MatSnackBar } from "@angular/material/snack-bar";
import { DataService } from "./services/import-factory.service";

@Component({
  selector: "app-import",
  templateUrl: "./import.component.html",
  styleUrls: ["./import.component.scss"],
})
export class ImportComponent implements OnInit {
  isLoadingResults = false;
  tables = ImportEntityMap;

  selectedTable: ImportEntity;
  importEntity = ImportEntity;
  importCommonEntity = ImportCommonEntity;
  commonFLag = false;
  allowUpdate = true;

  files: any[] = [];
  uploadLoading = false;
  errors;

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
    this.uploadLoading = true;

    if (this.files.length > 0) {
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
              this.errors =
                err[ImportEntityMap.get(this.selectedTable) + "Errors"];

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
              console.log(err);
              this.errors =
                err[ImportCommonEntityMap.get(this.selectedTable) + "Errors"];
              this.uploadLoading = false;
            }
          );
      }
    } else {
      this.snackbar.open("Please select a file to import !", "Ok", {
        duration: 5000,
      });
    }
  }
}
