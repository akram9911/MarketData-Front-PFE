import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Request } from "../models/request.model";
import { HttpClient, HttpResponse, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "src/app/core/common/routes";
import { RequestDto } from '../models/request-dto.model';
import { Status } from '../../status/models/status.model';
import { RequestSearch } from '../models/requestSearch.model';

@Injectable({
  providedIn: "root"
})
export class RequestService extends ApiService<Request> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.QR_API_URL;
  }

  public GetById(id: number): Observable<Request> {
    return super.get(Routes.api_requests_prefix + id);
  }

  public GetByRequestType(id: number): Observable<Request> {
    return super.get(Routes.api_requests_prefix + "RequestTypeSearch?TypeId=" + id);
  }

  public GetAll(): Observable<Request[]> {
    return super.getList(Routes.api_requests_prefix);
  }

  public Add(element: RequestDto): Observable<Request> {
    return this.post(Routes.api_requests_prefix, element);
  }

  public Update(id: number, element: RequestDto): Observable<any> {
    return this.put(Routes.api_requests_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_requests_prefix + id);
  }

  public DeleteRequest(id: number): Observable<any> {
    return this.delete(Routes.api_requests_prefix + Routes.api_delete_suffix + id);
  }

  public GetPagedList(
    typeID: number,
    pageNo: number,
    pageSize: number,
    statusToShowID: number[],
  ): Observable<HttpResponse<Request[]>> {
    let params = `?page=${pageNo}&pageSize=${pageSize}&typeId=${typeID}`;

    for (let i = 0; i < statusToShowID.length; i++) {
      params += `&statusIds[${i}]=${statusToShowID[i]}`;
    }

    return super.getPagedList(
      Routes.api_requests_types_prefix + params
    );
  }

  public Count(typeId: number, statusToShowID: number[]): Observable<number> {
    let params = `?typeId=${typeId}`;

    for (let i = 0; i < statusToShowID.length; i++) {
      params += `&statusIds[${i}]=${statusToShowID[i]}`;
    }
    return super.count(Routes.api_requests_prefix + Routes.api_count_suffix +  params);
  }

  public Search(
    input: RequestSearch,
    pageNo: number,
    pageSize: number,
    StartDate: Date,
    EndDate: Date): Observable<Request[]> {
    return super.search(Routes.api_requests_prefix + Routes.api_search_suffix + "?title=" + input.Title +
     "&typeRequestID=" + input.RequestTypeID
    + "&statusID=" + input.StatusID + "&emergencyLevelID=" + input.EmergencyLevelID + "&direction=" + input.Direction
    + "&agentID=" + input.AgentID + "&userID=" + input.UserID + "&StartDate=" + this.formatDate(StartDate) + "&EndDate=" + this.formatDate(EndDate) +
    "&pageNo=" + pageNo + "&pageSize=" + pageSize + "&ticketTypeID=" + input.TicketTypeID);
  }
}
