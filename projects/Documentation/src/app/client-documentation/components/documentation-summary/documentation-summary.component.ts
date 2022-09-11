import {
  Component,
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
import { DocumentDto } from "../../models/document-dto.model";
import {
  MatTreeFlattener,
  MatTreeFlatDataSource,
} from "@angular/material/tree";
import { Router } from "@angular/router";

/*
  Component Type : UI Widget
  Name : Documentation Summary
  Description : This component is used to generate the summary of a specific categories, it includes an Input property (Category),
                and an Output event emitter, that's triggerd when a document is selected.
*/
@Component({
  selector: "app-documentation-summary",
  templateUrl: "./documentation-summary.component.html",
  styleUrls: ["./documentation-summary.component.scss"],
})
export class DocumentationSummaryComponent implements OnChanges {
  // selected category
  @Input() category: number;
  @Input() draftChecked: boolean;

  // Event emitter to trigger a callback when a document is selected
  @Output() titleClick: EventEmitter<any> = new EventEmitter();
  @Output() documentContentSelected: EventEmitter<any> = new EventEmitter();

  documentsTree: GroupedDocument;
  emptyResults = false;
  previousValue = undefined;
  constructor(
    private documentService: DocumentService,
    private router: Router
  ) {}

  titleClicked(documentId: number): void {
    this.router.navigate(["documentation/detailsDocument", documentId]);
    // this.titleClick.emit(documentId);
    // this.documentContentSelected.emit(documentId);
  }

  ngOnChanges(change: SimpleChanges) {
    this.previousValue = change.category.previousValue;
    if (
      this.previousValue &&
      this.previousValue != null &&
      change.category.firstChange
    ) {
      this.draftChecked = true;
      if (this.category != null) {
        this.onChangeDraft(this.draftChecked);
      } else {
        this.emptyResults = true;
      }
    } else if (!change.category.firstChange) {
      this.draftChecked = false;
      this.onChangeDraft(this.draftChecked);
    }
  }

  // Document Tree settings
  private _transformer = (node: GroupedDocument, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.title,
      level,
      id: node.id,
      // content: node.,
    };
  }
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

  fillDocumentTree(categoryId: number, draft: boolean): void {
    this.documentService
      .Search(new DocumentDto({ CategoryId: categoryId, IsDraft: draft }))
      .subscribe(
        (res) => {
          if (res.length > 0) {
            this.emptyResults = false;
            this.documentsTree = this.documentService.GetTree(res);
            this.dataSource.data = [this.documentsTree];
          } else {
            this.emptyResults = true;
          }
        },
        (err) => {
          this.emptyResults = true;
          // console.log(err);
        }
      );
  }

  onChangeDraft(checked: boolean) {
    this.draftChecked = checked;
    this.fillDocumentTree(this.category, checked);
  }
}
