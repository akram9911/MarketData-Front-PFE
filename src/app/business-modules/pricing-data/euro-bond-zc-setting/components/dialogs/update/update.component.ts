import { AfterViewInit, Component, Inject, OnInit } from "@angular/core";
import {
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { EuroBondZcSettingService } from "../../../services/euro-bond-zc-setting.service";
import { CurveMaturity } from "../../../../common/enums/curve-maturity.enum";
import { EuroBond } from "../../../models/euro-bond.model";
import { Console } from "console";

@Component({
  selector: "app-update",
  templateUrl: "./update.component.html",
  styleUrls: ["./update.component.scss"],
})
export class UpdateComponent implements OnInit, AfterViewInit {
  updateForm: UntypedFormGroup;
  CurveMaturityEnum = [CurveMaturity.ShortTerm, CurveMaturity.LongTerm];
  selectedCurveMaturity: any;
  selectedIsin : any;
  errors;

  //auto complete isin
  searchIsinControl = new UntypedFormControl("");
  isins: string[];

  bondsReferentialList : any[];

  constructor(
    public dialogRef: MatDialogRef<UpdateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private euroBondZcSettingService: EuroBondZcSettingService,
    // private bondService: BondService,
    // private issuerService: IssuerService,
    private fb: UntypedFormBuilder
  ) {}
  ngAfterViewInit(): void {
    if(this.data.update)
    {
      this.selectedCurveMaturity=CurveMaturity[this.data?.element?.CurveMaturity.toString()];
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.fillIsinLists();
    // this.fillLists();
  }

  getOptionLabel(option: CurveMaturity) {
    switch (option) {
      case CurveMaturity.ShortTerm:
        return "Short Term";
      case CurveMaturity.LongTerm:
        return "Long Term";
      default:
        throw new Error("Unsupported option");
    }
  }
  initForm() {
    this.updateForm = this.fb.group({
      Isin: [{ value: this.data?.element?.Isin, disabled: this.data.update },[Validators.required]],
      Name: [{ value: this.data?.element?.Name, disabled: true },[Validators.required]],
      CouponRate: [{ value: this.data?.element?.CouponRate, disabled: true },[Validators.required]],
      MaturityDate: [{ value: this.data?.element?.MaturityDate, disabled: true },[Validators.required]],
      IssuedAmount: [{ value: this.data?.element?.IssuedAmount, disabled: true },[Validators.required]],
      CurveMaturity : [this.data?.element?.CurveMaturity ]

    });
  }

  fillIsinLists() {
    this.euroBondZcSettingService.GetReferentialEuroBonds().subscribe(
      (res) => {
        this.bondsReferentialList = res;
       console.log(JSON.stringify(res));
      },
      (err) => {
        this.bondsReferentialList = [];
      }
    );
  }
  onIsinChange(ev) {
    if(!this.data.update)
    {
      let e=this.bondsReferentialList.filter(p=>p.Isin==this.selectedIsin)[0];
            this.updateForm.patchValue({
              Isin: e.Isin,
              Name: e.Name,
              CouponRate: e.CouponRate,
              MaturityDate: e.MaturityDate,
              IssuedAmount: e.IssuedAmmount
              //  CurveMaturity : this.selectedCurveMaturity

      });
    }
  }
  onCurveMaturityChange(ev) {
        this.updateForm.patchValue({
        CurveMaturity : this.selectedCurveMaturity
    });
  }

  hasAnyShortTerm()
  {
    // this.bondsReferentialList.find(p=>p.)
    return true;
  }
  submit() {
    console.log(this.selectedCurveMaturity);
    if(this.updateForm.valid)
    {

    if (this.data.update) {
      let objData=new EuroBond(); objData=this.updateForm.getRawValue();
      objData.CurveMaturity=this.selectedCurveMaturity;
      this.euroBondZcSettingService
        .Update(this.data.element.ID,objData)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            });
          },
          (err) => {
            this.errors = err;
          }
        );
    } else {

      let objData =new EuroBond(); objData={
        ...this.updateForm.getRawValue(),
        Id: 0,
      };
      objData.CurveMaturity=this.selectedCurveMaturity;
      this.euroBondZcSettingService
        .Add(objData)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            });
          },
          (err) => {
            this.errors = err;
          }
        );
    }
  }
  }
}
