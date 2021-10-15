import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Request } from "../models/request.model";
import { HttpClient, HttpResponse, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { RequestDto } from "../models/request-dto.model";
import { Status } from "../../status/models/status.model";
import { RequestSearch } from "../models/requestSearch.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RequestService extends ApiService<Request> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Request> {
    return super.get(Routes.api_requests_prefix + id);
  }

  public GetByRequestType(id: number): Observable<Request> {
    return super.get(
      Routes.api_requests_prefix + "RequestTypeSearch?TypeId=" + id
    );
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
    return this.delete(
      Routes.api_requests_prefix + CommonRoutes.api_delete_suffix + id
    );
  }

  public GetPagedList(
    typeID: number,
    pageNo: number,
    pageSize: number,
    statusToShowID: number[]
  ): Observable<HttpResponse<Request[]>> {
    return super.postPagedList(
      Routes.api_requests_types_prefix + `?page=${pageNo}&pageSize=${pageSize}`,
      {
        statusIds: statusToShowID,
        TypeId: typeID,
      }
    );
  }

  public Count(typeId: number, statusToShowID: number[]): Observable<number> {
    return super.countPost(
      Routes.api_requests_prefix + CommonRoutes.api_count_suffix,
      { TypeId: typeId, statusIds: statusToShowID }
    );
  }

  public Search(
    input: RequestSearch,
    pageNo: number,
    pageSize: number,
    StartDate: Date,
    EndDate: Date
  ): Observable<HttpResponse<Request[]>> {
    return super.SearchPost(
      Routes.api_requests_prefix +
        CommonRoutes.api_search_suffix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize,
      {
        Title: input.Title,
        RequestTypeID: input.RequestTypeID,
        StatusID: input.StatusID,
        EmergencyLevelID: input.EmergencyLevelID,
        Direction: input.Direction,
        AgentID: input.AgentID,
        UserID: input.UserID,
        StartDate: this.formatDate(StartDate),
        EndDate: this.formatDate(EndDate),
        TicketTypeID: input.TicketTypeID,
      }
    );
  }
}
