import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DeleteComponent } from 'src/app/core/ui/components/crud/delete/delete.component';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { NOTIFICATION_ADDED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { CurveConfigCurrencyMap } from '../../common/enums';
import { UpdateFxforwardCurveTypeComponent } from '../../wizards/update-configuration/instrument-dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component';
import { FxForwardCurveResultService } from './services/fxforward-curve-result.service';

@Component({
  selector: 'app-fxforward-curve-type',
  templateUrl: './fxforward-curve-type.component.html',
  styleUrls: ['./fxforward-curve-type.component.scss']
})
export class FxforwardCurveTypeComponent extends PswCRUDComponent {
  currencies = CurveConfigCurrencyMap;
  curveTypes = [];
  insturmentConfigs = [];

  @Input() instrumentConfig;

  constructor(
    private fxForwardCurveTypeService: FxForwardCurveResultService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "FxForward Curve Type Configuration";
    this.displayedColumns = this.columns = [
      "Currency",
      "CurveTypeConfig",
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
    this.fxForwardCurveTypeService.SearchByInstrumentConfig(this.instrumentConfig).subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
        this.isLoadingResults = false;
        this.isEmptyResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isLoadingResults = false;
        this.isEmptyResults = true;
      }
    );
  }

  Update(element = null, update = false) {
    super.Dialog(
      {
        element,
        update,
      },
      UpdateFxforwardCurveTypeComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }


  Delete(element) {
    super.Dialog(
      {
        id: element.ID,
        service: this.fxForwardCurveTypeService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(result.message);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
