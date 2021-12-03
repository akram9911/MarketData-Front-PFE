import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { RepoDeal } from "../../models/repo.model";
import { RepoService } from "../../services/repo.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedRepo: RepoDeal;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _RepoDealService: RepoService
  ) {}

  ngOnInit() {
    this._RepoDealService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.selectedRepo = res;
      },
      (err) => {
        // TODO
      }
    );
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
