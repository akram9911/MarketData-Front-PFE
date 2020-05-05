import { Component, OnInit, Inject } from '@angular/core';
import { SwapDeal, SwapLeg, SwapSchedule } from '../../models/swap.model';
import { MatDialogRef, MAT_DIALOG_DATA, MatTableDataSource } from '@angular/material';
import { element } from 'protractor';
import { SwapDealService } from '../../services/swap.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {


  displayedColumns: string[] = 
  [
    'StartDate',
    'MaturityDate',
];

dispalyedSwapScheduleColumns : string[] = 
[
  'SwapLegId',
  'Indexation',
  'CashFlowType',
  'StartDate',
  'EndDate',
  'PaymentDate',
  'CashFlow',
  'Rate',
  'FixingDate',
  'ForwardStartDate',
  'ForwardEndDate',
  'FloatingRate',
  'AdditiveMargin',
  'MultiplyMargin',
  'MaximumRate',
  'MinimumRate',
  'PeriodType',
  'Principal',
  'Strike'
];
  swapLegs : SwapLeg[] =  [];
  swapSchedules : SwapSchedule[] = [];
  selectedSwapDeal : SwapDeal

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _SwapDealService : SwapDealService
  ) 
  {
  }

  ngOnInit() {
    let data : SwapSchedule[] = []
    this._SwapDealService.GetById(this.data.element.ID).subscribe(res => {
      
      this.selectedSwapDeal = res;
      this.swapLegs = res.SwapLegs;
       res.SwapLegs.forEach(swapLeg => 
       {   
        
         for(let i = 0;i<swapLeg.SwapSchedules.length;i++)
         {
            swapLeg.SwapSchedules[i].SwapLeg = swapLeg;
            data.push(swapLeg.SwapSchedules[i]);
         }
          
        });
        this.swapSchedules = data
        console.log("swapSchedule : " + this.swapSchedules);
    },err => {
      //TODO
    })
  //  console.log(this.selectedSwapDeal);
    
  }
  onNoClick(): void {
    this.dialogRef.close();
  }

}
