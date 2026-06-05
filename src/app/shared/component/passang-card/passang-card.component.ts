import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipass } from '../../model/passenger';
import { PassengerService } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-passang-card',
  templateUrl: './passang-card.component.html',
  styleUrls: ['./passang-card.component.scss']
})
export class PassangCardComponent implements OnInit {

  isInEditmode:boolean=false
  @Input() passobj!:Ipass

  @ViewChild('fullname') fullname!:ElementRef

  constructor(private _passenger:PassengerService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  }

  onupdate(){
    this.passobj.fullname = this.fullname.nativeElement.value
    this._passenger.onpasupdate(this.passobj)
    .subscribe(res=>{
      this._snackbar.opensnackbar(res)
      this.isInEditmode=false
    })
  }


  onremovepass(){
    this._passenger.onremovepass(this.passobj.id)
    .subscribe(res=>{
      this._snackbar.opensnackbar(res)
    })
  }

}
