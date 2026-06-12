import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class AiAnalysisService {
  private readonly baseUrl = `${environment.MARKET_API_URL}/AiAnalysis`;

  constructor(private http: HttpClient) {}

  analyze(request: any): Observable<any> {
  const endpoint = this.getEndpoint(request.analysisType);

  console.log("Base URL =", this.baseUrl);
  console.log("Endpoint =", endpoint);
  console.log("Full URL =", `${this.baseUrl}/${endpoint}?api-version=1.0`);
  console.log("Payload sent =", request);

  return this.http.post(
    `${this.baseUrl}/${endpoint}?api-version=1.0`,
    request
  );
}

  private getEndpoint(type: string): string {
    switch (type) {
      case "EndOfDay":
        return "endofday";
      
      case "TransactionCurve":
        return "transactioncurve";
      case "SenegalYield":
        return "senegalyield";
      default:
        return "endofday";
    }
  }
}