import { Component, OnInit } from "@angular/core";
import { BondCashFlows } from 'projects/ReferentialData/src/app/bonds/models/bond-cashflow.model';
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE } from "src/app/core/common/helpers/helpers";
import { GraphHelpers } from 'src/app/core/graphs/graph-helpers';
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  BondPricingSearchCriteria,
  BondPricerCurveTypeMap,
} from "../bond-pricer/models/bond-pricer-criteria.model";
import { BondPricing } from "../bond-pricer/models/bond-pricing.model";
import { PricerService } from "../bond-pricer/services/pricer.service";

@Component({
  selector: "app-bond-price-evolution",
  templateUrl: "./bond-price-evolution.component.html",
  styleUrls: ["./bond-price-evolution.component.scss"],
})
export class BondPriceEvolutionComponent implements OnInit {
  isLoadingResults: boolean = false;
  isEmptyResults: boolean = false;
  expanded: boolean = true;

  criteria: BondPricingSearchCriteria;
  bonds: Bond[] = [];
  curves = BondPricerCurveTypeMap;

  bondPriceEvolution: any;

  paramsError = false;

  bondPricingDateStart;
  bondPricingDateEnd;

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss: SidebarStateService
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
    this.fillLists();
    this.criteria = new BondPricingSearchCriteria();
  }

  fillLists(): void {
    let validCriteria = new BondSearchCriteria();
    validCriteria.IsValid = true;
    this.bondService.Search(validCriteria, 1, 25).subscribe((res) => {
      this.bonds = res.body;
    });
  }

  getPrices(): void {
    this.paramsError = false;
    this.criteria.pricingDateStart = LONGDATE(this.bondPricingDateStart);
    this.criteria.pricingDateEnd = LONGDATE(this.bondPricingDateEnd);
    this.isLoadingResults = true;
    this.pricingService.getBondPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.bondPriceEvolution = res;
        this.generateGraphData(res);
        this.getDetails();
        this.isLoadingResults = false;
      },
      (err) => {
        this.bondPriceEvolution = null;
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  bond: Bond;
  cashflows: BondCashFlows[] = [];
  bondCashFlowsDisplayColumns=[
    "PeriodStart",
    "PeriodEnd",
    "EffectiveRate",
    "PaymentDate",
    "InterestCashFlow",
    "RedemptionCashFlow",
    "TotalCashFlow",
    "ReimbursedNominal",
    "RemainingNominal",
    "FixStart",
    "FixEnd",
    "IndexationRate",
    "Mode",
    "AdditiveMargin",
    "MultiplicativeMargin",
    "Cap",
    "Floor",
    "ResetFrequency",
  ];
  getDetails(): void {
    let criteria = new BondSearchCriteria();
    criteria.Bond.Isin = this.criteria.isin;

    this.bondService.Search(criteria, 1, 1).subscribe(
      (res) => {
        this.bond = res.body[0];
        this.bondService.getBondCashFlows(this.bond.ID).subscribe(
          (res) => {
            this.cashflows = res;
            this.isLoadingResults = false;
          },
          (err) => {
            this.isLoadingResults = false;
          }
        );
      },
      (err) => {
        this.isLoadingResults = false;
      }
    );
  }

  generateGraphData(data) {
    let evolutionData = [];
    Object.keys(data).map((key) => {
      evolutionData.push({
        name: key,
        value : data[key],
      })
    });



    this.series = [
      {
        name: this.criteria.isin +" Price Evolution",
        series: evolutionData,
      },
    ];

  }

  gradient = true;
  xAxis = true;
  yAxis = true;
  timeline = false;
  colorScheme = {
    domain: ["#106d60"],
  };
  xAxisTicks = [];
  series: any[] = [];

  xtickformat = GraphHelpers.xTickDateFormat;
}
