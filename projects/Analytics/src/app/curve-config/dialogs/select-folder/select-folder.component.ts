import { Component, HostListener, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";

@Component({
  selector: "app-select-folder",
  templateUrl: "./select-folder.component.html",
  styleUrls: ["./select-folder.component.scss"],
})
export class SelectFolderComponent implements OnInit {
  folders = [];
  selectedFolders;
  constructor(
    public dialogRef: MatDialogRef<SelectFolderComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  @HostListener("window:keyup", ["$event"])
  handleMousemove(event) {
    if(event.keyCode == 13)
      this.submit()
  }

  fillLists(): void {
    this.folders = this.data.allFolders.filter(
      (f) => !this.data?.excludedFolders.includes(f.Name)
    );
  }

  submit(): void {
    this.dialogRef.close({
      selection: true,
      folders: this.selectedFolders,
    });
  }
}
