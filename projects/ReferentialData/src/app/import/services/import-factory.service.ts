import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ImportEntity } from "../models/entity-import.enum";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DataService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  Upload(workSheetName: number, allowUpdate: boolean, files): Observable<any> {
    const formData: FormData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append(i.toString(), files[i], files[i].name);
    }
    return super.uploadFiles(
      `/Data/Upload?workSheetName=${workSheetName}&allowUpdate=${allowUpdate}`,
      formData,
      { reportProgress: true, observe: "events" }
    );
  }

  UploadCommon(
    commonWorkSheetName: number,
    allowUpdate: boolean,
    files
  ): Observable<any> {
    const formData: FormData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append(i.toString(), files[i], files[i].name);
    }
    return super.uploadFiles(
      `/Data/UploadCommon?commonWorkSheetName=${commonWorkSheetName}&allowUpdate=${allowUpdate}`,
      formData,
      { reportProgress: true, observe: "events" }
    );
  }
}
