import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../service/passenger.service';
import { Ipass } from '../../model/passenger';

@Component({
  selector: 'app-passang-dashbord',
  templateUrl: './passang-dashbord.component.html',
  styleUrls: ['./passang-dashbord.component.scss']
})
export class PassangDashbordComponent implements OnInit {

passarry:Array<Ipass> =[]
checkeddata!:number

  constructor(private _passservice:PassengerService) { }

  ngOnInit(): void {

    this._passservice.fetchdata()
    .subscribe(res=>{
      this.passarry=res
    })

    // this._passservice.getcheckeddata()
    // .subscribe(res=>{
    //   this.checkeddata=res
    // })

  }

   get getcheckeddata():number{
   return this.checkeddata=this.passarry.filter(t=>t.checkedIn).length
  }



}
