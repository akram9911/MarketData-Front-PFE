import { QR_API_NAME } from "./../../../../../src/environments/environment.consts";
import { environment } from "src/environments/environment";
import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from "@angular/animations";
import { MatDialog } from "@angular/material";
import { UrlRedirectionService } from "src/app/core/services/url-redirection.service";
import { PdfDialogComponent } from "src/app/core/ui/components/pdf-dialog/pdf-dialog.component";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  addins = [
    {
      url: "assets/pdfs/referential_addin.pdf",
      title: "Referential Data Addin",
      icon: "fa-lg fa fa-file-invoice-dollar",
    },
    {
      url: "assets/pdfs/market_addin.pdf",
      title: "Market Data Addin",
      icon: "fa-lg fa fa-landmark",
    },
    {
      url: "assets/pdfs/pricing_addin.pdf",
      title: "Pricing Data Addin",
      icon: "fa-lg fa fa-chart-line",
    },
    {
      url: "assets/pdfs/deals_addin.pdf",
      title: "Deals Addin",
      icon: "fa-lg fa fa-handshake",
    },
  ];

  apis = [
    {
      token: true,
      url: environment.BASE_URL + CONSTS.REFERENTIAL_API_NAME,
      title: "Referential Data API",
      icon: "fa-lg fa fa-file-invoice-dollar",
    },
    {
      token: true,
      url: environment.BASE_URL + CONSTS.MARKET_API_NAME,
      title: "Market Data API",
      icon: "fa-lg fa fa-landmark",
    },
    {
      token: true,
      url: environment.BASE_URL + CONSTS.PRICING_API_NAME,
      title: "PRICING Data API",
      icon: "fa-lg fa fa-chart-line",
    },
    {
      token: true,
      url: environment.BASE_URL + CONSTS.DEALS_API_NAME,
      title: "Deals Data API",
      icon: "fa-lg fa fa-handshake",
    },
    {
      token: true,
      url: environment.BASE_URL + CONSTS.SECURITY_API_NAME,
      title: "Security API",
      icon: "fa-lg fa fa-user-shield",
    },
    {
      token: true,
      url: environment.BASE_URL + CONSTS.QR_API_NAME,
      title: "Support API",
      icon: "fa-lg fa fa-question-circle",
    },
  ];

  technicalDocs = [
    {
      token: false,
      url: environment.BASE_URL + "/doctech/referenceData/index.html",
      title: "Referential Data Technical Documentation",
      icon: "fa-lg fa fa-file-invoice-dollar",
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/MarketDataConnector/index.html",
      title: "Market Data Technical Documentation",
      icon: "fa-lg fa fa-landmark",
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/PricingData/index.html",
      title: "Pricing Data Technical Documentation",
      icon: "fa-lg fa fa-chart-line",
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/DealData/index.html",
      title: "Deals Technical Documentation",
      icon: "fa-lg fa fa-handshake",
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/Security/index.html",
      title: "Security Technical Documentation",
      icon: "fa-lg fa fa-user-shield",
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/qr/index.html",
      title: "Support Technical API",
      icon: "fa-lg fa fa-question-circle",
    },
  ];

  constructor(
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    public _url: UrlRedirectionService
  ) {
    this._sss.setIsNavDisabled(false);
  }

  ngOnInit() {}

  UserDoc(filename: string) {
    const dialogRef = this.dialog.open(PdfDialogComponent, {
      data: filename,
      width: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
}
