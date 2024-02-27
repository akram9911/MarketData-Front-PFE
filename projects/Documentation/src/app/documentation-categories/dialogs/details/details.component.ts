import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { Category } from "../../models/category.model";
import { CategoryService } from "../../services/category.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedCategory = new Category();
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.getCategoryById(this.data.categoryId);
  }
  getCategoryById(categoryId: number) {
    this._categoryService.GetById(categoryId).subscribe(
      (result) => {
        this.selectedCategory = result;
        console.log(result);
      },
      (err) => {
        console.log(err);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
      message: "Dialog Closed",
    });
  }
}
