import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";
import { DataSource } from "@angular/cdk/collections";
import { LegacyPageEvent as PageEvent, MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { TerminateComponent } from "../terminate/terminate.component";

@Component({
  selector: "psw-crud",
  templateUrl: "./psw-crud.component.html",
  styleUrls: ["./psw-crud.component.scss"],
})
export class PswCRUDComponent extends TerminateComponent implements OnInit {
  @Input()
  Title = "";

  @Input()
  Options: DatatableOptions;

  @Input()
  Data: any[] = [];

  @Input()
  Columns: Column[] = [];

  @Output() addClick = new EventEmitter();
  @Output() deleteClick = new EventEmitter();
  @Output() editClick = new EventEmitter();
  @Output() auditClick = new EventEmitter();
  @Output() detailsClick = new EventEmitter();

  dataSource;
  length = 0;
  pageSize = 10;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  columnsNames: string[] = [];

  // Accordion bools
  filter_expansion = false;

  constructor() {
    super();
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource(this.Data);
    this.length = this.Data.length;
    this.Options.hasSort
      ? (this.dataSource.sort = this.sort)
      : (this.columnsNames = this.Columns.map((e) => e.name));
  }

  applyFilter(filterValue) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddHandler() {
    this.addClick.emit("Add Emitted");
  }
  DeleteHandler(element: any) {
    this.deleteClick.emit(element);
  }
  EditHandler(element: any) {
    this.editClick.emit(element);
  }
  AuditHandler(element: any) {
    this.auditClick.emit(element);
  }
  DetailsHandler(element: any) {
    this.detailsClick.emit(element);
  }
}

export class DatatableOptions {
  hasFilter = true;
  hasAnalytics = false;
  hasAdd = true;
  hasExport = true;
  hasCRUDOps = false;
  hasPagination = true;
  hasSort = false;
}

export class Column {
  name: string;
  friendlyName: string;
  type: string = "string" || "number" || "date";
}
