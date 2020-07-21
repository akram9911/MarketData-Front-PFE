import { Component, OnInit } from "@angular/core";
import { ExcelImporterService } from "src/app/core/services/excel/excel-importer.service";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ImportEntityMap, ImportEntity } from "./models/entity-import.enum";
import { BondService } from "../bonds/services/bond.service";
import { CorporateActionService } from "../corporate-action/services/corporate-action.service";
import { EquityService } from "../actions/services/equity.service";
import { CashflowService } from "../bonds/services/cashflow.service";
import { BondConvertibilityOptionService } from "../bonds/services/bond-convertibility-option.service";
import { BondOptionService } from "../bonds/services/bond-option.service";
import { BondDto } from "../bonds/models/bond-dto.model";
import { EquityDto } from "../actions/models/search/equity-dto.model";
import { CorporateActionDto } from "../corporate-action/models/corporate-action-dto.model";
import { BondCashFlowsDto } from "../bonds/models/bond-cashflow.model";
import { BondEuropeanOptionDto } from "../bonds/models/bond-european-option.model";
import { BondConvertibilityOptionsDto } from "../bonds/models/bond-convertibility-options.model";
import { ImportMapper } from './helpers/import-mapper';
import { BasicServiceFactory } from '../basic/services/basic-factory';

@Component({
  selector: "app-import",
  templateUrl: "./import.component.html",
  styleUrls: ["./import.component.scss"]
})
export class ImportComponent implements OnInit {
  isLoadingResults: boolean = false;
  tables = ImportEntityMap;

  selectedTable: ImportEntity;

  errors;

  constructor(
    private _excelService: ExcelImporterService,
    private _bondService: BondService,
    private _ostService: CorporateActionService,
    private _equityService: EquityService,
    private _cashflowService: CashflowService,
    private _convertibilityService: BondConvertibilityOptionService,
    private _optionsService: BondOptionService,
    private _commonFactory : BasicServiceFactory,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
  }

  progressRate: number = 0;
  doneRate: number = 0;

  importFiles() {
    this.doneRate = 0
    //global progress rate for all files
    this.progressRate = 100;
    if(this.files.length == 0){
      this.errors = "Please select a file to import !"
    }
    //Looping the uploaded files
    this.files.map((x : File) => {
      //local progress rate for each file
      let localProgressRate = 0;
      if (this.selectedTable != ImportEntity.All) {
        this._excelService.ImportExcelFile(x).subscribe(
          res => {
            //Always taking the first sheet
            let arr: any[] = Object.values(res)[0] as any[];

            localProgressRate = this.progressRate / arr.length;
            this.insertValues(arr, localProgressRate , x.name);
          },
          err => {
            this.errors = err;
          }
        );
      }
    });
  }
  results = new Map<string, any>([])
  insertValues(arr: any[], localRate: number , filename) {
    let items = []
    this.results.set(filename,items)
    switch (this.selectedTable) {
      case ImportEntity.Bond:
        arr.map(e => {
          let mapper = new ImportMapper(this._commonFactory);
          e = mapper.Map(e, ImportEntity.Bond)
          console.log(e)
          // this._bondService.Add(new BondDto(e)).subscribe(
          //   res => {
          //     this.doneRate += localRate;
          //     items.push({ item: e, status: "Imported", error: null });
          //   },
          //   err => {
          //     items.push({
          //       item: e,
          //       status: "Error while importation",
          //       error: err
          //     });
          //   }
          // );
        });
        break;
      case ImportEntity.Equity:
        arr.map(e => {
          this._equityService.Add(new EquityDto(e)).subscribe(
            res => {
              this.doneRate += localRate;
              items.push({ item: e, status: "Imported", error: null });
            },
            err => {
              items.push({
                item: e,
                status: "Error while importation",
                error: err
              });
            }
          );
        });
        break;
      case ImportEntity.CorporateAction:
        arr.map(e => {
          this._ostService.Add(new CorporateActionDto(e)).subscribe(
            res => {
              this.doneRate += localRate;
              items.push({ item: e, status: "Imported", error: null });
            },
            err => {
              this.doneRate += localRate;

              items.push({
                item: e,
                status: "Error while importation",
                error: err
              });
            }
          );
        });
        break;

      case ImportEntity.BondCashFlow:
        arr.map(e => {
          this._cashflowService.Add(new BondCashFlowsDto(e)).subscribe(
            res => {
              this.doneRate += localRate;
              items.push({ item: e, status: "Imported", error: null });
            },
            err => {
              items.push({
                item: e,
                status: "Error while importation",
                error: err
              });
            }
          );
        });
        break;
      case ImportEntity.BondOption:
        arr.map(e => {
          this._optionsService.Add(new BondEuropeanOptionDto(e)).subscribe(
            res => {
              this.doneRate += localRate;
              items.push({ item: e, status: "Imported", error: null });
            },
            err => {
              items.push({
                item: e,
                status: "Error while importation",
                error: err
              });
            }
          );
        });
        break;
      case ImportEntity.BondConvertibility:
        arr.map(e => {
          this._convertibilityService
            .Add(new BondConvertibilityOptionsDto(e))
            .subscribe(
              res => {
                this.doneRate += localRate;
                items.push({ item: e, status: "Imported", error: null });
              },
              err => {
                items.push({
                  item: e,
                  status: "Error while importation",
                  error: err
                });
              }
            );
        });
        break;
      default:
        this.errors =
          "Import target error (The selected table mapping doesn't exist) !";
        break;
    }
  }

  onFileChange(ev) {
    const file = ev.target.files[0];
    this._excelService.ImportExcelFile(file).subscribe(
      res => {
        console.log(res);
      },
      err => {
        console.log(err);
      }
    );
  }

  files: any = [];

  uploadFile(event) {
    for (let index = 0; index < event.length; index++) {
      const element = event[index];
      this.files.push(element);
    }
  }
  deleteAttachment(index) {
    this.files.splice(index, 1);
  }
}
