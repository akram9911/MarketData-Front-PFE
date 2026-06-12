import { Component } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { AiAnalysisService } from "../services/ai-analysis";

interface AiAnalysisRequest {
  analysisType: string;
  question: string;
  dateStart: string | null;
  dateEnd: string | null;
}

interface AiAnalysisResponse {
  Answer: string | null;
  AnalysisType: string | null;
  DateStart: string | null;
  DateEnd: string | null;
  DataRowsAnalyzed: number;
  Success: boolean;
  ErrorMessage: string | null;
}

@Component({
  selector: "app-ai-analysis",
  templateUrl: "./ai-analysis.html",
  styleUrls: ["./ai-analysis.scss"],
})
export class AiAnalysisComponent extends PswCRUDComponent {
  expanded = false;

  analysisTypes = [
    { label: "End Of Day", value: "EndOfDay" },
    { label: "Transaction Curve", value: "TransactionCurve" },
    { label: "Senegal Yield", value: "SenegalYield" },
  ];

  request: AiAnalysisRequest = {
    analysisType: "EndOfDay",
    question: "",
    dateStart: null,
    dateEnd: null,
  };

  result: AiAnalysisResponse | null = null;
  errorMessage: string | null = null;

  constructor(
    private aiAnalysisService: AiAnalysisService,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(null, _sss, _title, snackbarService, route);
    this.title = "AI Analysis";
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
  super.ngOnInit();
  this.isLoadingResults = false;
}

  onAnalysisTypeChange(value: string): void {
    this.request.analysisType = value;
  }

  onDateStartChange(value: string): void {
    this.request.dateStart = value || null;
  }

  onDateEndChange(value: string): void {
    this.request.dateEnd = value || null;
  }

  onQuestionChange(value: string): void {
    this.request.question = value || "";
  }

  Analyze(): void {
  console.log("Analyze clicked");
  console.log("Request payload =", this.request);

  this.isLoadingResults = true;
  this.result = null;
  this.errorMessage = null;
  this.isEmptyResults = false;

  this.aiAnalysisService.analyze(this.request).subscribe(
    (res: AiAnalysisResponse) => {
      console.log("API success =", res);
      this.result = res;
      this.isEmptyResults = !res;
    },
    (err) => {
      console.log("API error =", err);
      this.errorMessage =
        err?.error?.ErrorMessage ||
        err?.error?.message ||
        err?.message ||
        "An error occurred while running AI analysis.";
      this.isEmptyResults = true;
    },
    () => {
      this.isLoadingResults = false;
    }
  );
}

  Reset(): void {
    this.request = {
      analysisType: "EndOfDay",
      question: "",
      dateStart: null,
      dateEnd: null,
    };
    this.result = null;
    this.errorMessage = null;
    this.isEmptyResults = false;
  }

  copyAnswer(): void {
    if (!this.result?.Answer) {
      return;
    }

    navigator.clipboard.writeText(this.result.Answer).then(() => {
      this.snackbarService.open("Answer copied to clipboard", "OK", {
        duration: 2500,
      });
    });
  }
}