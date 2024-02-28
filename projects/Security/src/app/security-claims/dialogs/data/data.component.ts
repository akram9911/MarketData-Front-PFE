import { Component, OnInit, Inject } from "@angular/core";

import { SecurityClaimDataService } from "../../services/security-claim-data.service";
import { SecurityClaimData } from "../../models/security-claim-data.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-data",
  templateUrl: "./data.component.html",
  styleUrls: ["./data.component.scss"],
})
export class DataComponent implements OnInit {
  datas: MatTableDataSource<SecurityClaimData>;
  displayedColumns: string[] = ["Key", "Value", "Description", "Operations"];
  selectedData: SecurityClaimData;

  errors;

  constructor(
    public dialogRef: MatDialogRef<DataComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dataService: SecurityClaimDataService
  ) {}

  ngOnInit() {
    this.selectedData = new SecurityClaimData();
    this.getAll();
  }

  getAll() {
    this._dataService.GetAll().subscribe(
      (res) => {
        this.datas = new MatTableDataSource(res);
      },
      (err) => {
        this.datas = new MatTableDataSource([]);
      }
    );
  }

  edit(element: SecurityClaimData) {
    this.selectedData = element;
  }

  delete(element: SecurityClaimData) {
    this._dataService.Delete(element.Id).subscribe(
      (res) => {
        this.getAll();
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  save() {
    if (this.selectedData.Id != null) {
      this._dataService.Edit(this.selectedData, this.selectedData.Id).subscribe(
        (res) => {
          this.getAll();
        },
        (err) => {
          this.errors = err;
        }
      );
    } else {
      this._dataService.Add(this.selectedData).subscribe(
        (res) => {
          this.getAll();
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }
}
