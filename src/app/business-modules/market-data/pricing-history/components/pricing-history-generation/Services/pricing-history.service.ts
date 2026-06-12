import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface PricingHistoryGenerateRequest {
  curveType: string;
  startDate: string;
  endDate: string;
  forceUpdate: boolean;
}

@Injectable({ providedIn: "root" })
export class PricingHistoryService {
  constructor(private http: HttpClient) {}

  generate(req: PricingHistoryGenerateRequest): Observable<any> {
    return this.http.post("/api/v1/PriceHistories/Generate", req);
  }
}