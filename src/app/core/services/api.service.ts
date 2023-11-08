import { inject, Injectable } from "@angular/core";
import {
  HttpHeaders,
  HttpClient,
  HttpParams,
  HttpErrorResponse,
  HttpResponse,
  HttpContext,
  HttpContextToken,
} from "@angular/common/http";
import { Observable, of, throwError } from "rxjs";

import { catchError, map, shareReplay } from "rxjs/operators";
import { DatePipe } from "@angular/common";
import { IModel } from "../models/model";
import { Attachment } from "projects/QuantitativeResearch/src/app/attachment/models/attachment.model";
import { EnvService } from "./settings/env.service";
import { environment } from "src/environments/environment";

export const CACHED_ROUTE = new HttpContextToken(() => false);

@Injectable()
export class ApiService<T extends IModel> {
  private headers: HttpHeaders;
  protected readonly _dateFormat: string = "yyyyMMddTHHmmss";
  protected readonly _shortDateFormat: string = "yyyyMMdd";
  public api_url = environment.REFERENTIAL_API_URL;

  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected envService: EnvService
  ) {
    this.headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
  }

  /**
   * This async method loads the api url dynamically using the Dep$ Observable, it needs to be called
   * in every service constructor that extends ApiService
   * @param projectName  : the releated project to load
   */
  async loadApiUrlDynamically(projectName: string) {
      await this.envService.Deps$.subscribe((res) => {
        this.api_url = res.PlatformEnvironmentEndPoints.find(
          (x) => x.Project.Name == projectName
        ).UrlEndPoint.trimRight();
      });
  }

  protected formatErrors(error: any) {
    if (error instanceof HttpErrorResponse) {
      return throwError({
        message: error.error,
        status: error?.status,
        statusText: error?.statusText,
      });
    } else {
      return throwError(error.error);
    }
  }

  protected formatDate(d: Date): string {
    return this.datePipe.transform(d, this._dateFormat) || "";
  }

  protected get(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<T> {
    return this.http
      .get<T>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  public getAttachments(path: string): Observable<Blob> {
    return this.http.get(`${this.api_url}${path}`, {
      responseType: "blob",
    });
  }

  protected getBy(
    path1: string,
    path2: string,
    params: HttpParams = new HttpParams()
  ): Observable<T> {
    return this.http
      .get<T>(`${this.api_url}${path1 + "&" + path2}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected getAny<ST>(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<ST> {
    return this.http
      .get<ST>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  list: Observable<T[]>;

  protected getList(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<T[]> {
    if (!this.list) {
      this.list = this.http
        .get<T[]>(`${this.api_url}${path}`, {
          headers: this.headers,
          params,
        })
        .pipe(catchError(this.formatErrors));
    }

    return this.list;

    // return this.http
    //   .get<T[]>(`${this.api_url}${path}`, {
    //     headers: this.headers,
    //     params: params
    //   })
    //   .pipe(catchError(this.formatErrors));
  }

  /**
   * Get List of types other than T
   * @param path
   * @param params
   */
  protected getAnyList<ST>(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<ST[]> {
    return this.http
      .get<ST[]>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected getCommon<ST>(
    path: string,
    params: HttpParams = new HttpParams(),
    context: HttpContext = null
  ): Observable<ST> {
    return this.http
      .get<ST>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
        context,
      })
      .pipe(
        shareReplay({ bufferSize: 1, refCount: true }),
        catchError(this.formatErrors)
      );
  }

  protected put(
    path: string,
    body: Object = {},
    params: HttpParams = new HttpParams()
  ): Observable<any> {
    const headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
    return this.http
      .put<any>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected post(
    path: string,
    body: Object = {},
    params: HttpParams = new HttpParams()
  ): Observable<T> {
    const headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
    return this.http
      .post<T>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  postAttachments(path: string, data: FormData): Observable<Attachment> {
    const headers = new HttpHeaders();
    headers.append("Content-Type", "application/json");
    const httpOptions = { headers };
    return this.http.post<Attachment>(
      `${this.api_url}${path}`,
      data,
      httpOptions
    );
  }

  protected postAny<ST>(
    path: string,
    body: Object = {},
    params = {}
  ): Observable<ST[]> {
    const headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
    return this.http
      .post<ST[]>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected putAny<ST>(
    path: string,
    body: Object = {},
    params = {}
  ): Observable<ST[]> {
    const headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
    return this.http
      .put<ST[]>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected uploadFiles(
    path: string,
    body: Object = {},
    params = {}
  ): Observable<any> {
    // .set("Content-Type","multipart/form-data")
    const headers = new HttpHeaders().set("Accept", "application/json");
    return this.http
      .post(`${this.api_url}${path}`, body, {
        headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected delete(path: string): Observable<any> {
    return this.http
      .delete(`${this.api_url}${path}`)
      .pipe(catchError(this.formatErrors));
  }

  protected getPagedList(
    path: string,
    params = {}
  ): Observable<HttpResponse<T[]>> {
    return this.http
      .get<T[]>(`${this.api_url}${path}`, {
        observe: "response",
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected postPagedList(
    path: string,
    body: object = {},
    params = {}
  ): Observable<HttpResponse<T[]>> {
    return this.http
      .post<T[]>(`${this.api_url}${path}`, JSON.stringify(body), {
        observe: "response",
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected count(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<number> {
    return this.http
      .get<number>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected countPost(
    path: string,
    body: object = {},
    params: HttpParams = new HttpParams()
  ): Observable<number> {
    return this.http
      .post<number>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected search(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<T[]> {
    return this.http
      .get<T[]>(`${this.api_url}${path}`, {
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected SearchPost<ST>(
    path: string,
    body: object = {},
    params = {}
  ): Observable<HttpResponse<T[]>> {
    return this.http
      .post<T[]>(`${this.api_url}${path}`, JSON.stringify(body), {
        observe: "response",
        headers: this.headers,
        params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected download(
    path: string,
    filename,
    body: object = {},
    params = {}
  ): Observable<any> {
    return this.http
      .post(`${this.api_url}${path}`, JSON.stringify(body), {
        headers: this.headers,
        responseType: "blob" as "json",
        params,
      })
      .pipe(
        catchError(this.formatErrors),
        map((res) => {
          const binaryData = [];
          binaryData.push(res);
          const downloadLink = document.createElement("a");
          downloadLink.href = window.URL.createObjectURL(
            new Blob(binaryData, {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            })
          );
          if (filename) {
            downloadLink.setAttribute("download", filename);
          }
          document.body.appendChild(downloadLink);
          downloadLink.click();
          return of(true);
        })
      );
  }

  protected downloadGet(path: string, filename, params = {}): Observable<any> {
    return this.http
      .get(`${this.api_url}${path}`, {
        headers: this.headers,
        responseType: "blob" as "json",
        params,
      })
      .pipe(
        catchError(this.formatErrors),
        map((res) => {
          const binaryData = [];
          binaryData.push(res);
          const downloadLink = document.createElement("a");
          downloadLink.href = window.URL.createObjectURL(
            new Blob(binaryData, {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            })
          );
          if (filename) {
            downloadLink.setAttribute("download", filename);
          }
          document.body.appendChild(downloadLink);
          downloadLink.click();
          return of(true);
        })
      );
  }
}
