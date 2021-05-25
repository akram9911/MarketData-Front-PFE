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
  isLoadingResults: boolean = false;
  tables = ImportEntityMap;

  selectedTable: ImportEntity;

  errors;

  constructor(
    private _importService: DataService,
    private _sss: SidebarStateService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
  }

  progressRate: number = 0;
  doneRate: number = 0;
  importEntity = ImportEntity;
  importCommonEntity = ImportCommonEntity;
  commonFLag = false;
  allowUpdate = true;

  files: any[] = [];
  uploadLoading = false;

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

  onFileDropped($event) {
    this.prepareFilesList($event);
  }

  /**
   * handle file from browsing
   */
  fileBrowseHandler(files) {
    this.prepareFilesList(files);
  }

  /**
   * Delete file from files list
   * @param index (File index)
   */
  deleteFile(index: number) {
    this.files.splice(index, 1);
  }

  /**
   * Simulate the upload process
   */
  uploadFilesSimulator(index: number) {
    setTimeout(() => {
      if (index === this.files.length) {
        return;
      } else {
        const progressInterval = setInterval(() => {
          if (this.files[index].progress === 100) {
            clearInterval(progressInterval);
            this.uploadFilesSimulator(index + 1);
          } else {
            this.files[index].progress += 5;
          }
        }, 100);
      }
    }, 1000);
  }

  /**
   * Convert Files list to normal array list
   * @param files (Files List)
   */
  prepareFilesList(files: Array<any>) {
    if (files.length > 0) {
      for (const item of files) {
        let fileExtension = this.getFileExtension(item.name);
        item.progress = 0;
        let existingFile = this.files.filter((f) => f.name === item.name)[0];
        if (existingFile) {
          this.snackbar.open("Existing File", " OK", { duration: 2000 });
        } else if (item.size > 5242880) {
          this.snackbar.open("Size Overflow", " OK", { duration: 2000 });
        } else if (fileExtension == "xlsx") {
          this.files.push(item);
        } else {
          this.snackbar.open("Error Type", " OK", { duration: 2000 });
        }
      }
      this.uploadFilesSimulator(0);
    }
  }

  getFileExtension(filename: string) {
    return /[.]/.exec(filename) ? /[^.]+$/.exec(filename)[0] : undefined;
  }

  /**
   * format bytes
   * @param bytes (File size in bytes)
   * @param decimals (Decimals point)
   */
  formatBytes(bytes, decimals) {
    if (bytes === 0) {
      return "0 Bytes";
    }
    const k = 1024;
    const dm = decimals <= 0 ? 0 : decimals || 2;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  }
}
