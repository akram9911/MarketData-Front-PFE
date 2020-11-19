import { Component, OnInit } from '@angular/core';
import { MatDialog, MatSnackBar } from '@angular/material';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { DialogResponse } from 'src/app/core/ui/models/dialog-response.model';
import { SeedBondsComponent } from './dialogs/seed-bonds/seed-bonds.component';
import { SeedEquityComponent } from './dialogs/seed-equity/seed-equity.component';

@Component({
  selector: 'app-seed',
  templateUrl: './seed.component.html',
  styleUrls: ['./seed.component.scss']
})
export class SeedComponent extends BasicCRUDComponent {

  constructor(
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Seed Deals Data";
  }

  SeedBondDialog(): void {
    super.Dialog(
      { title: this.title },
      SeedBondsComponent,
      (result: DialogResponse) => {
        this.ShowNotification(result.message);
      },
      "80%"
    );
  }

  SeedEquityDialog(): void {
    super.Dialog(
      { title: this.title },
      SeedEquityComponent,
      (result: DialogResponse) => {
        this.ShowNotification(result.message);
      },
      "80%"
    );
  }

}
