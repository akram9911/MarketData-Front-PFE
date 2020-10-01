import { Component, OnInit, Inject } from "@angular/core";
import { DocumentService } from "../../services/document.service";
import { Document } from "../../models/document.model";
import { MathContent } from "src/app/modules/math-jax/models/math-content.model";
import { EditComponent } from "../edit/edit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {

  //Selected Document to view
  document: Document;

  //The WYSIWYG content to be displayed with mathjax
  selectedContent: MathContent;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private documentService: DocumentService,
    private _dialogService: MatDialog
  ) {}

  ngOnInit() {
    this.getItem(this.data.element.id);
  }

  getItem(id: number): void {
    this.documentService.GetById(id).subscribe((res) => {
      this.document = res;
      this.selectedContent = {
        mathml: res.Content,
      };
    });
  }

  Edit() {
    this.dialogRef.close({
      status: DialogResponseStatus.EditCallback,
      message: "Edit Signal to Main Component",
      callbackObject: this.document,
    });
  }

  Delete() {
    this.dialogRef.close({
      status: DialogResponseStatus.DeleteCallback,
      message: "Edit Signal to Main Component",
      callbackObject: this.document,
    });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
