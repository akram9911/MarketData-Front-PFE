import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { DocumentService } from "../../services/document.service";
import { Document } from '../../models/document.model';
import { MathContent } from 'src/app/modules/math-jax/models/math-content.model';

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  document: Document;
  selectedContent : MathContent

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private documentService: DocumentService
  ) {}

  ngOnInit() {
    this.getItem(this.data.element.id);
  }

  getItem(id: number): void {
    this.documentService.GetById(id).subscribe((res) => {
      this.document = res;
      this.selectedContent  = {
        mathml: res.Content
      }
    });
  }

  onNoClick(){
    this.dialogRef.close()
  }
}
