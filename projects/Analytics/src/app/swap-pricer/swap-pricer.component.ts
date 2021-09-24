import { Component, OnInit } from "@angular/core";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { SwapPricingSearchCriteria } from "./models/swap-pricing-search-criteria.model";
import { SwapPricingResults } from "./models/swap-pricing.model";
import { SwapPricerService } from "./services/swap-pricer.service";

@Component({
  selector: "app-swap-pricer",
  templateUrl: "./swap-pricer.component.html",
  styleUrls: ["./swap-pricer.component.scss"],
})
export class SwapPricerComponent implements OnInit {
  errors;
  results: SwapPricingResults;
  criteria: SwapPricingSearchCriteria;
  isLoading = false;
  expanded: boolean = true;

  constructor(private swapPricerService: SwapPricerService) {}

  ngOnInit(): void {
    this.criteria = new SwapPricingSearchCriteria();
  }

  getSwapPricingResults(): void {
    this.isLoading = true;
    this.swapPricerService.getSwapPricing(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.isLoading = false;
      },
      () => {}
    );
  }
}
