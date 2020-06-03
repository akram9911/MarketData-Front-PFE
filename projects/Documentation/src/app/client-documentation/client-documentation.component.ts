import { Component, OnInit } from '@angular/core';
import { MatDialog, MatSnackBar } from '@angular/material';
import { AddComponent } from './dialogs/add/add.component';
import { SidebarStateService } from 'src/app/services/singelton/sidebar-state.service';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { Title } from '@angular/platform-browser';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { CategoryService } from '../documentation-categories/services/category.service';
import { DocumentService } from './services/document.service';

@Component({
  selector: 'app-client-documentation',
  templateUrl: './client-documentation.component.html',
  styleUrls: ['./client-documentation.component.scss']
})
export class ClientDocumentationComponent extends BasicCRUDComponent {
  title = "";
  /**
   * Mat Table DataSource
   */
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = false;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */

  expanded = true;



  constructor(
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private categoryService : CategoryService,
    private documentService : DocumentService
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Documentation";
  }

  ngOnInit() {
    //base ngOnInit
    super.ngOnInit();
    this.getAll();
    this.IsPagedComponent = false;
  }


  Add() {
    super.Dialog(
      { title: this.title },
      AddComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      },
      "80%"
    );
  }

}
