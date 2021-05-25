import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { DialogResponse } from 'src/app/core/ui/models/dialog-response.model';
import { SeedDealsComponent } from './dialogs/seed-deals/seed-deals.component';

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
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Seed Deals Data";
  }


  SeedDialog(title, value): void {
    super.Dialog(
      { title, value   },
      SeedDealsComponent,
      (result: DialogResponse) => {
        //this.ShowNotification(result.message);
      },
      "80%"
    );
  }

}
