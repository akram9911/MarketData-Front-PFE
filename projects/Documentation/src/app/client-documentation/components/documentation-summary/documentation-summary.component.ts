import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
} from "@angular/core";
import { FlatTreeControl } from "@angular/cdk/tree";
import { DocumentNode } from "../../dialogs/add/add.component";
import {
  GroupedDocument,
  DocumentService,
} from "../../services/document.service";
import { MatTreeFlattener, MatTreeFlatDataSource } from "@angular/material";
import { DocumentDto } from "../../models/document-dto.model";

@Component({
  selector: "app-documentation-summary",
  templateUrl: "./documentation-summary.component.html",
  styleUrls: ["./documentation-summary.component.scss"],
})
export class DocumentationSummaryComponent implements OnChanges {
  @Input() category: number;
  @Output() titleClick:EventEmitter<any> = new EventEmitter();


  documentsTree: GroupedDocument;
  emptyResults = false;

  constructor(private documentService: DocumentService) {}


  titleClicked(documentId : number) : void{
    this.titleClick.emit(documentId)
  }

  ngOnChanges(change: SimpleChanges) {
    console.log(change)
    console.log(this.category);
    if (this.category != null) {
      this.fillDocumentTree(this.category);
    } else {
      this.emptyResults = true;
    }
  }

  //Document Tree settings
  private _transformer = (node: GroupedDocument, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.title,
      level,
      id: node.id,
    };
  };
  treeControl = new FlatTreeControl<DocumentNode>(
    (node) => node.level,
    (node) => node.expandable
  );
  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );
  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  hasChild = (_: number, node: DocumentNode) => node.expandable;

  fillDocumentTree(categoryId: number): void {
    this.documentService
      .Search(new DocumentDto({ CategoryId: categoryId }))
      .subscribe(
        (res) => {
          this.emptyResults = false;

          this.documentsTree = this.documentService.GetTree(res);
          this.dataSource.data = [this.documentsTree];
        },
        (err) => {
          this.emptyResults = true;
          console.log(err);
        }
      );
  }
}
