import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { LoginComponent } from "../login/login.component";

@Component({
  selector: "app-not-authorized",
  templateUrl: "./not-authorized.component.html",
  styleUrls: ["./not-authorized.component.scss"],
})
export class NotAuthorizedComponent implements OnInit {
  returnURL = "";
  constructor(
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private router: Router,
    private _sss: SidebarStateService
  ) {
    this._sss.setIsNavDisabled(true);
    this.route.queryParams.subscribe((params) => {
      this.returnURL = params.returnUrl;
    });
  }

  ngOnInit() {}

  login() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.router.navigateByUrl(this.returnURL);
      }
    });
  }
}
