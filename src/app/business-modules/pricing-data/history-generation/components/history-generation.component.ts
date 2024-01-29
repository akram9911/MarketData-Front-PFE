import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BamCurveExtendedService } from "../../components/bam-curve-extended/services/bam-curve-extended.service";
import { BAMCurveService } from "../../components/bam-curve/services/bamcurve.service";
import { Currency } from "../../components/common/enums/currency.enum";
import { DiscountedExchangeRateService } from "../../components/discounted-exchange-rate/services/discounted-exchange-rate.service";
import { FundingCurveServiceFactory } from "../../components/funding-curve/services/funding-curve-factory";
import { ZeroCouponService } from "../../zero-coupon/services/zero-coupon.service";

@Component({
  selector: "app-history-generation",
  templateUrl: "./history-generation.component.html",
  styleUrls: ["./history-generation.component.scss"],
})
export class HistoryGenerationComponent implements OnInit {
  curves = [
    "Funding Curve",
    "BAM",
    "BAM Zero Coupon",
    "BAM Extended",
    "Discounted Exchange Rates",
  ];
  selectedCurve;
  currencies = Currency;
  fundingCurveService;
  criteria = {
    tradeDateStart: null,
    tradeDateEnd: null,
    forceUpdate: false,
    currency1: null,
    currency2: null,
  };
  errors;
  loading = false;

  constructor(
    private fundingCurveFactory: FundingCurveServiceFactory,
    private bamService: BAMCurveService,
    private bamExtendedService: BamCurveExtendedService,
    private zcService: ZeroCouponService,
    private derService: DiscountedExchangeRateService,
    private sss: SidebarStateService
  ) {
    this.sss.setIsNavDisabled(false);
    this.selectedCurve = this.curves[0];
  }

  ngOnInit(): void {}

  loadService(currency) {
    this.fundingCurveService = this.fundingCurveFactory.Get(currency);
  }

  generateHistory() {
    this.loading = true;
    switch (this.selectedCurve) {
      case "Funding Curve":
        this.fundingCurveService.GenerateHistory(this.criteria).subscribe(
          (res) => {
            this.loading = false;
          },
          (err) => {
            this.errors = err.message;
            this.loading = false;
          }
        );
        break;
      case "BAM":
        this.bamService.GenerateHistory(this.criteria).subscribe(
          (res) => {
            this.loading = false;
          },
          (err) => {
            this.errors = err.message;
            this.loading = false;
          }
        );
        break;
      case "BAM Extended":
        this.bamExtendedService.GenerateHistory(this.criteria).subscribe(
          (res) => {
            this.loading = false;
          },
          (err) => {
            this.errors = err.message;
            this.loading = false;
          }
        );
        break;
      case "BAM Zero Coupon":
        this.zcService.GenerateHistory(this.criteria).subscribe(
          (res) => {
            this.loading = false;
          },
          (err) => {
            this.errors = err.message;
            this.loading = false;
          }
        );
        break;
      case "Discounted Exchange Rates":
        this.derService.GenerateHistory(this.criteria).subscribe(
          (res) => {
            this.loading = false;
          },
          (err) => {
            this.errors = err.message;
            this.loading = false;
          }
        );
        break;
    }
  }

  isFunding = true;
  isDER = false;

  changeCurve(c) {
    switch (c) {
      case "Funding Curve":
        this.isFunding = true;
        break;
      case "Discounted Exchange Rates":
        this.isFunding = false;
        this.isDER = true;
        break;
      default:
        this.isDER = false;
        this.isFunding = false;
    }
  }
}
