import { Component } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { finalize } from "rxjs/operators";
import { PricingHistoryService } from "./Services/pricing-history.service";

@Component({
  selector: "app-pricing-history-generation",
  templateUrl: "./pricing-history-generation.component.html",
  styleUrls: ["./pricing-history-generation.component.scss"],
})
export class PricingHistoryGenerationComponent {
  isLoading = false;

  startDate: Date | null = null;
  endDate: Date | null = null;

  curves = [
    { label: "Bond", value: "Bond" },
    { label: "Equity", value: "Equity" },
    { label: "Fixing", value: "Fixing" },
    { label: "Forex", value: "Forex" },
    { label: "Curve", value: "Curve" },
    { label: "Fixing BKAM", value: "FixingBKAM" },
  { label: "TransactionCurve BKAM", value: "TransactionCurveBKAM" },
  
    
  ];

  selectedCurve: string = "CURVES";
  forceUpdate = false;

  constructor(
    private pricingHistoryService: PricingHistoryService,
    private snackBar: MatSnackBar
  ) {}

  private toApiDateFormat(d: any): string {
  const date: Date = d?._isAMomentObject ? d.toDate() : d;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    date.getFullYear() +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    "T00:00:00"
  );
}

  
  generate() {
    console.log("Generate clicked", {
      selectedCurve: this.selectedCurve,
      startDate: this.startDate,
      endDate: this.endDate,
      forceUpdate: this.forceUpdate,
    });

    if (!this.selectedCurve) {
      this.snackBar.open("Veuillez sélectionner un type", "OK", { duration: 3000 });
      return;
    }
    if (!this.startDate || !this.endDate) {
      this.snackBar.open("Veuillez sélectionner une période", "OK", { duration: 3000 });
      return;
    }

    if (this.isLoading) return;
    this.isLoading = true;

    

    // ✅ PriceHistories classique
    const request = {
  curveType: this.selectedCurve,
  startDate: this.toApiDateFormat(this.startDate),
  endDate: this.toApiDateFormat(this.endDate),
  forceUpdate: this.forceUpdate,
};

    this.pricingHistoryService
      .generate(request)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => this.snackBar.open("Job lancé avec succès ✅", "OK", { duration: 3000 }),
        error: (err) => {
          console.error("Generate error", err);
          this.snackBar.open("Erreur ❌", "OK", { duration: 5000 });
        },
      });
  }
}