import { MatDialog, MatSnackBar } from '@angular/material';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DialogResponse } from 'src/app/core/ui/models/dialog-response.model';

export class BaseAddDialog extends TerminateComponent{
    constructor(
        private _dialogService: MatDialog,
        private _ssService: SidebarStateService,
        private _titleService: Title,
        private _snackbar: MatSnackBar
      ) {
        super();
      }
    /**
   * Dialog Default Callback
   */
  DIALOG_CALLBACK = (res: DialogResponse) => {
    this.ShowNotification(res.message);
  };
  
  Dialog(data: any, dialog, result_callback, width = "40%", height = null) {
    const dialogRef = this._dialogService.open(dialog, {
      data,
      width,
      height,
      autoFocus: false,
      maxHeight: "90vh",
      disableClose: true
    });
    dialogRef.afterClosed().subscribe(result_callback || this.DIALOG_CALLBACK);
  }

  /**
   * Show toast alert
   * @param message
   */
  ShowNotification(message) {
    this._snackbar.open(message, "Ok", {
      duration: 3000,
    });
  }
  
}