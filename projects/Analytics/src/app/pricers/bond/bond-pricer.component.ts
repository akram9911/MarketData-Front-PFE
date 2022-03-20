import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatGridTileHeaderCssMatStyler } from "@angular/material/grid-list";
import { Title } from "@angular/platform-browser";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { BondPriceDetailsComponent } from "./dialogs/bond-price-details/bond-price-details.component";
import {
  BondPricerCurveTypeMap,
  BondPricingSearchCriteria,
} from "./models/bond-pricer-criteria.model";
import { BondPricerService } from "./services/bond-pricer.service";

@Component({
  selector: "app-bond-pricer",
  templateUrl: "./bond-pricer.component.html",
  styleUrls: ["./bond-pricer.component.scss"],
})
export class BondPricerComponent extends TerminateComponent implements OnInit {
  errors;
  isLoading = false;
  expanded = true;
  ytm = false;
  bonds: Bond[] = [];
  curves = BondPricerCurveTypeMap;

  chartOptions: Partial<ApexChartOptions>;
  results = [];
  bondPriceData = [];

  isins = [
    "MA0002008128",
    "MA0002015578",
    "MA0002016436",
    "MA0002015636",
    "MA0002015719",
    "MA0002016626",
    "MA0002014944",
    "MA0002016352",
    "MA0002015073",
    "MA0002012922",
    "MA0002016527",
    "MA0002015263",
    "MA0002016741",
    "MA0002007096",
    "MA0002007922",
    "MA0002016576",
    "MA0002016717",
    "MA0002015198",
    "MA0002015529",
    "MA0002016519",
    "MA0002014324",
    "MA0002015362",
    "MA0002015545",
  ];

  criteria;
  constructor(
    private bondService: BondService,
    private pricerService: BondPricerService,
    private title: Title,
    private sss: SidebarStateService,
    private dialog: MatDialog
  ) {
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Bond Pricer");
  }

  ngOnInit(): void {
    this.criteria = new BondPricingSearchCriteria();
    this.fillLists();
    this.initChartOptions();
    this.sss.NavToogle$.subscribe((res) => {
      this.refreshSeries();
    });
  }

  fillLists(): void {
    this.isLoading = true;
    const criteria = new BondSearchCriteria();
    criteria.IsValid = true;
    this.bondService.Search(criteria, 1, 99999).subscribe(
      (res) => {
        this.bonds = res.body
        /* .filter((bond) => this.isins.includes(bond.Isin)); */
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Bond Price Evolution",
      },
      chart: {
        height: 350,
        type: "area",
        events: {
          markerClick: (
            event,
            chartContext,
            { seriesIndex, dataPointIndex, config }
          ) => {
            this.showMarkerDialog(seriesIndex);
          },
        },
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "DiscountingCurve",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              dateFormatter(timestamp): string {
                return new Date(timestamp).toDateString();
              },
            },
          },
        },
      },
      colors: ["#333F48"],
      series: [],
      tooltip: {
        x: {
          format: "dd MMM yyyy",
        },
      },
      xaxis: {
        type: "datetime",
        labels: {
          format: "dd MMM yyyy",
        },
        tooltip: {
          enabled: false,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      fill: {
        gradient: {
          opacityFrom: 0.7,
          opacityTo: 0,
        },
      },
      yaxis: {
        labels: {
          show: true,
          formatter(value: number) {
            return value.toFixed(4);
          },
        },
        tickAmount: 4,
        floating: false,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      stroke: {
        width: 3,
        curve: "straight",
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
      dataLabels: {
        enabled: false,
      },
    };
  }

  getBondPricingEvolution(): void {
    if (this.ytm) {
      this.getBondPriceYTM();
      return;
    }

    this.isLoading = true;
    this.results = [];
    this.errors = null;
    this.pricerService.getBondPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.fillChartData(res);
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.results = [];
        this.isLoading = false;
      }
    );
  }

  getBondPriceYTM(): void {
    this.ytm = !this.ytm;
    this.dialog.open(BondPriceDetailsComponent, {
      data: {
        criteria: this.criteria,
        ytm: true,
      },
      width: "80%",
      height: "90%",
    });
  }

  fillChartData(data): void {
    this.bondPriceData = data.map((x) => {
      return {
        x: new Date(x.PricingDate),
        y: x.Price,
        element: x,
      };
    });
    this.chartOptions.series = [
      {
        data: this.bondPriceData,
        name: "Bond Price Evolution",
        color: "#658D1B",
      },
    ];
  }

  refreshSeries(): void {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  showMarkerDialog(idx): void {
    this.dialog.open(BondPriceDetailsComponent, {
      data: {
        isin: this.criteria.isin,
        curveType: this.criteria.curveType,
        element: this.bondPriceData[idx].element,
        criteria: this.criteria,
        ytm: this.ytm,
      },
      width: "80%",
      height: "90%",
    });
  }
}
