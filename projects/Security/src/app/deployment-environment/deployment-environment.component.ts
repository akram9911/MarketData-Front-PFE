import { Component, OnInit } from '@angular/core';
import { MatDialog, MatSnackBar, MatTableDataSource } from '@angular/material';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ExcelService } from 'src/app/core/services/excel.service';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { NOTIFICATION_ADDED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { AddComponent } from './dialogs/add/add.component';
import { DeploymentEnvironmentService } from './services/deployment-environment.service';

@Component({
  selector: 'app-deployment-environment',
  templateUrl: './deployment-environment.component.html',
  styleUrls: ['./deployment-environment.component.scss']
})
export class DeploymentEnvironmentComponent extends BasicCRUDComponent{

  constructor(
    private depService: DeploymentEnvironmentService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Deployment Environments";
    this.displayedColumns = this.columns = [
      "Name",
      "ShortName",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getAll();
  }

  getAll(): void {
    super.getAll();
    this.depService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
      },
      (err) => {
        console.log(err);
      },
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  Export() {

  }

  Add(){
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  Audit(model) {

  }

  Edit(model){

  }

  Delete(model){

  }


}
