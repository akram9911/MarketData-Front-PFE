import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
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
    @Inject(MAT_DIALOG_DATA) public data: any,
    private folderService: CurveConfigFolderService
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  fillLists(): void {
    this.folderService.GetAll().subscribe(
      (res) => {
        this.folders = res.filter(
          (f) => !this.data?.excludedFolders.map((x) => x.Name).includes(f.Name)
        );
      },
      (err) => {
        this.folders = [];
      }
    );
  }

  submit(): void {
    this.dialogRef.close({
      selection: true,
      folders: this.selectedFolders,
    });
  }
}
