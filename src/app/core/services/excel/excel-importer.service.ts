import { Injectable } from "@angular/core";
//import * as XLSX from "xlsx";
import { Observable, of, Subscriber } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ExcelImporterService {
  constructor() {}

  /* ImportExcelFile(file): Observable<any> {
    const reader = new FileReader();
    let workbook = null;
    let data = null;
    reader.readAsBinaryString(file);

    return Observable.create((observer: Subscriber<any[]>): void => {
      reader.onload = (event) => {
        const resData = reader.result;
        workbook = XLSX.read(resData, { type: "binary", cellDates: true });
        data = workbook.SheetNames.reduce((initial, name) => {
          const sheet = workbook.Sheets[name];
          initial[name] = XLSX.utils.sheet_to_json(sheet);
          return initial;
        }, {});
        observer.next(data);
        observer.complete();
      };

      reader.onerror = (err): void => {
        observer.error(err);
      };
    });
  } */
}
