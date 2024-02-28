import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Component({
  selector: "app-psw-upload",
  templateUrl: "./psw-upload.component.html",
  styleUrls: ["./psw-upload.component.scss"],
})
export class PswUploadComponent implements OnInit {
  progressRate = 0;
  doneRate = 0;
  commonFLag = false;
  allowUpdate = true;

  files: any[] = [];
  uploadLoading = false;

  @Input() extensions = [];
  @Input() multiple = false;
  @Output() filesUploaded = new EventEmitter();

  constructor(private snackbar: MatSnackBar) {}

  ngOnInit(): void {}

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
    this.filesUploaded.emit(this.files);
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
        const fileExtension = this.getFileExtension(item.name);
        item.progress = 0;
        const existingFile = this.files.filter((f) => f.name === item.name)[0];
        if (!this.multiple && this.files.length >= 1) {
          this.snackbar.open("You can't upload more than 1 file!", " OK", {
            duration: 2000,
          });
          return;
        }
        if (existingFile) {
          this.snackbar.open("Existing File", " OK", { duration: 2000 });
          return;
        }
        if (item.size > 5242880) {
          this.snackbar.open("Size Overflow", " OK", { duration: 2000 });
          return;
        }
        if (this.extensions.includes(fileExtension)) {
          this.uploadFilesSimulator(0);
          this.files.push(item);
          this.filesUploaded.emit(this.files);
          return;
        } else {
          this.snackbar.open(
            "Please select a file with the following extensions : " +
              this.extensions.join(";"),
            " OK",
            { duration: 2000 }
          );
        }
      }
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
