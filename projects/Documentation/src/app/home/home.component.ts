import { environment } from "src/environments/environment";
import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { UrlRedirectionService } from "src/app/core/services/url-redirection.service";
import { PdfDialogComponent } from "src/app/core/ui/components/psw-pdf-dialog/psw-pdf-dialog.component";
import { CdgkProdConsts, CONSTS } from "src/environments/environment.consts";
import { CategoryService } from "../documentation-categories/services/category.service";
import { TagService } from "../documentation-tags/service/tag.service";
import { VersionService } from "../documentation-version/service/version.service";
import { DocumentService } from "../client-documentation/services/document.service";
import { Router } from "@angular/router";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";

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
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.REFERENTIAL_API_NAME
          : environment.REFERENTIAL_API_NAME),
      title: "Referential Data API",
      icon: "fa-lg fa fa-file-invoice-dollar",
      active: false,
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: true,
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.MARKET_API_NAME
          : environment.MARKET_API_NAME),
      title: "Market Data API",
      icon: "fa-lg fa fa-landmark",
      active: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: true,
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.PRICING_API_NAME
          : environment.PRICING_API_NAME),
      title: "Pricing Data API",
      icon: "fa-lg fa fa-chart-line",
      active: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: true,
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.DEALS_API_NAME
          : environment.DEALS_API_NAME),
      title: "Deals Data API",
      icon: "fa-lg fa fa-handshake",
      active: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: true,
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.SECURITY_API_NAME
          : environment.SECURITY_API_NAME),
      title: "Security API",
      icon: "fa-lg fa fa-user-shield",
      active: false,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: true,
      url:
        environment.BASE_URL +
        (environment.environmentName == "cdgkProd"
          ? CdgkProdConsts.QR_API_NAME
          : environment.QR_API_NAME),
      title: "Support API",
      icon: "fa-lg fa fa-question-circle",
      active: false,
      project: CONSTS.QR_PROJECT_NAME,
      areas: ["doc"],
    },
  ];

  technicalDocs = [
    {
      token: false,
      url: environment.BASE_URL + "/doctech/referenceData/index.html",
      title: "Referential Data Technical Documentation",
      icon: "fa-lg fa fa-file-invoice-dollar",
      active: false,
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/MarketDataConnector/index.html",
      title: "Market Data Technical Documentation",
      icon: "fa-lg fa fa-landmark",
      active: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/PricingData/index.html",
      title: "Pricing Data Technical Documentation",
      icon: "fa-lg fa fa-chart-line",
      active: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/DealsData/index.html",
      title: "Deals Technical Documentation",
      icon: "fa-lg fa fa-handshake",
      active: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/Security/index.html",
      title: "Security Technical Documentation",
      icon: "fa-lg fa fa-user-shield",
      active: false,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: ["doc"],
    },
    {
      token: false,
      url: environment.BASE_URL + "/doctech/qr/index.html",
      title: "Support Technical API",
      icon: "fa-lg fa fa-question-circle",
      active: false,
      project: CONSTS.QR_PROJECT_NAME,
      areas: ["doc"],
    },
  ];

  categoriesCount = 0;
  tagsCount = 0;
  versionsCount = 0;
  documentsCount = 0;

  errorMessage;

  constructor(
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    public _url: UrlRedirectionService,
    private _categoryService: CategoryService,
    private _tagService: TagService,
    private _versionService: VersionService,
    private _documentService: DocumentService,
    private router: Router,
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService
  ) {
    this._sss.setIsNavDisabled(false);
  }

  ngOnInit() {
    this.count();
    this.authService.currentUser.subscribe(
      (user) => {
        this.verifyMenus(user.claims);
      },
      (err) => {
        this.errorMessage = "Error Loading Claims !";
      }
    );
  }
  verifyMenus(claims): void {
    this.apis.forEach((menu) => {
      menu.active = this.claimVerifier.VerifiyWithArea(
        menu.project,
        menu.areas,
        claims
      );
    });
    this.technicalDocs.forEach((menu) => {
      menu.active = this.claimVerifier.VerifiyWithArea(
        menu.project,
        menu.areas,
        claims
      );
    });
  }
  count() {
    this._categoryService.GetAll().subscribe((resultCategories) => {
      this.categoriesCount = resultCategories.length;
    });
    this._tagService.GetAll().subscribe((resutTags) => {
      this.tagsCount = resutTags.length;
    });

    this._versionService.GetAll().subscribe((resultVersions) => {
      this.versionsCount = resultVersions.length;
    });

    this._documentService.GetAll().subscribe((resultDocuments) => {
      this.documentsCount = resultDocuments.length;
    });
  }

  gotToTags() {
    this.router.navigate(["documentation/tags"]);
  }

  gotToCategories() {
    this.router.navigate(["documentation/categories"]);
  }

  gotToVersions() {
    this.router.navigate(["documentation/version"]);
  }

  gotToDocuments() {
    this.router.navigate(["documentation/docs"]);
  }
  UserDoc(filename: string) {
    const dialogRef = this.dialog.open(PdfDialogComponent, {
      data: filename,
      width: "80%",
      height: "90%",
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
}
