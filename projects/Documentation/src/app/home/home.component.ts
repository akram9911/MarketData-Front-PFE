import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from "@angular/animations";
import { UrlRedirectionService } from "src/app/core/services/url-redirection.service";
import { PdfDialogComponent } from 'src/app/core/ui/components/pdf-dialog/pdf-dialog.component';
import { MatDialog } from '@angular/material/dialog';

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
  filenames = [
    "assets/pdfs/referential_addin.pdf",
    "assets/pdfs/market_addin.pdf",
    "assets/pdfs/pricing_addin.pdf",
    "assets/pdfs/deals_addin.pdf",
  ]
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

  go(link: string, token : boolean = true) {
    if(token){
      this._url.GoWithToken(link);
    }else{
      window.open(link ,'_blank');
    }

  }

  UserDoc(idx: number) {
    const dialogRef = this.dialog.open(PdfDialogComponent, {
      data: this.filenames[idx],
      width: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }


}
