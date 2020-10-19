import { Component, OnInit, Inject, Output, EventEmitter } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from "@angular/material";
import { DocumentService } from "../../services/document.service";
import { Document } from "../../models/document.model";
import { MathContent } from "src/app/modules/math-jax/models/math-content.model";
import { EditComponent } from "../edit/edit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { DocumentContent } from '../../models/document-content.model';
import { Version } from '../../../documentation-version/models/version.model';
import { version } from 'punycode';
import { Tag } from '../../../documentation-tags/models/tag.model';

export interface MathContents {
  latex?: string;
  mathmls?: string[];
  versions?: string[];
}
@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {

  //Selected Document to view
  document: Document;
  documentContent: DocumentContent[];
  documentContentByVersion: DocumentContent;
  documentContentList: DocumentContent[];
  versiontList: Version[];
  isDraft: boolean;
  isDraftedDocument: boolean;
  tags:Tag[];

  //The WYSIWYG content to be displayed with mathjax
  selectedContent: MathContent;
  selectedContents: MathContents;

  @Output() emitterVersionId: EventEmitter<any> = new EventEmitter();
  documentTitle: string;
  currentContent: string;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private documentService: DocumentService,
    private _dialogService: MatDialog
  ) { }

  ngOnInit() {
    this.getItem(this.data.element.id);
    this.getByDocumentId(this.data.element.id);
    //this.getBy(this.data.element.id, 2);
  }

  getItem(id: number): void {
    this.documentService.GetById(id).subscribe((res) => {
      this.document = res;
      this.documentTitle = res.DocumentContents.filter(t => t.DocumentID === id)[0].Title;
      this.currentContent = res.DocumentContents.filter(t => t.IsActiveContent === true)[0].Content;
    });
  }

  getByDocumentId(id: number) {
    this.documentService.GetByDocumentId(id).subscribe((result) => {
      this.documentContent = result;
      this.tags = result.filter(t => t.DocumentID == id)[0].Tags;
      this.versiontList = result.map(o => o.Version);
      this.selectedContents = {
        mathmls: result.map(o => o.Content),
      };
    });
  }

  getBy(documentId: number, versionId: number) {
    this.documentService.GetBy(documentId, versionId).subscribe((result) => {
      this.documentContentByVersion = result;
      //this.emitterVersionId.emit(this.documentContentByVersion.VersionID);
    });
  }

  restoreVersion(documentId: number, versionId: number){
    console.log("documentId", documentId);
    console.log("versionId", versionId);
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