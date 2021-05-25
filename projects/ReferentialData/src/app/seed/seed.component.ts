import { Component, OnInit } from "@angular/core";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { SeedBondsComponent } from "./dialogs/seed-bonds/seed-bonds.component";
import {
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { SeedEquityComponent } from "./dialogs/seed-equity/seed-equity.component";
import { SeedCorpActionComponent } from "./dialogs/seed-corp-action/seed-corp-action.component";
import { ActivatedRoute } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-seed",
  templateUrl: "./seed.component.html",
  styleUrls: ["./seed.component.scss"],
})
export class SeedComponent extends BasicCRUDComponent {
  constructor(
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route : ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Seed Data";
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

  SeedCorpActionDialog(): void {
    super.Dialog(
      { title: this.title },
      SeedCorpActionComponent,
      (result: DialogResponse) => {
        this.ShowNotification(result.message);
      },
      "80%"
    );
  }
}
