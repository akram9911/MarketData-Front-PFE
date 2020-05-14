import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/services/singelton/sidebar-state.service";
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from "@angular/animations";
import { MatDialog } from "@angular/material";
import { UrlRedirectionService } from "src/app/core/services/url-redirection.service";
import { UserDocumentationComponent } from "src/app/domains/documentation/pages/user-documentation/user-documentation.component";
import { OtherDocumentationComponent } from "src/app/domains/documentation/pages/other-documentation/other-documentation.component";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
  animations: [
    trigger("changeDivSize", [
      state(
        "initial",
        style({
          opacity: 0,
        })
      ),
      state(
        "final",
        style({
          opacity: 1,
        })
      ),
      transition("initial=>final", animate("900ms ease")),
      transition("final=>initial", animate("200ms ease")),
    ]),
  ],
})
export class HomeComponent implements OnInit {
  constructor(
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private _url: UrlRedirectionService
  ) {
    this._sss.setIsNavDisabled(false);
  }

  ngOnInit() {}

  currentState = "initial";
  currentState_technical = "initial";
  currentState_user = "initial";

  changeState() {
    this.currentState = this.currentState === "initial" ? "final" : "initial";
  }
  changeTechnicalState() {
    this.currentState_technical =
      this.currentState_technical === "initial" ? "final" : "initial";
  }
  changeUserState() {
    this.currentState_user =
      this.currentState_user === "initial" ? "final" : "initial";
  }

  go(link: string) {
    this._url.GoWithToken(link);
  }

  UserDoc(idx: number) {
    const dialogRef = this.dialog.open(UserDocumentationComponent, {
      data: idx,
      width: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }

  OtherDoc() {
    const dialogRef = this.dialog.open(OtherDocumentationComponent, {
      width: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
}
