import { Injectable } from '@angular/core';
import { Ipass } from '../model/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  passengerarry:Array<Ipass> = [{
        id: 1,
        fullname: 'Stephen',
        checkedIn: true,
        checkInDate: 1490742000000,
        children: null
    }, {
        id: 2,
        fullname: 'Rose',
        checkedIn: false,
        checkInDate: null,
        children: [{ name: 'Ted', age: 12 }, { name: 'Chloe', age: 7 }]
    }, {
        id: 3,
        fullname: 'James',
        checkedIn: true,
        checkInDate: 1491606000000,
        children: null
    }, {
        id: 4,
        fullname: 'Louise',
        checkedIn: true,
        checkInDate: 1488412800000,
        children: [{ name: 'Jessica', age: 1 }]
    }, {
        id: 5,
        fullname: 'Tina',
        checkedIn: false,
        checkInDate: null,
        children: null
    }];

  constructor() { }

  fetchdata():Observable<Ipass[]>{
    return of (this.passengerarry)

  }




  onpasupdate(pupdat:Ipass):Observable<string>{
   let getindex =  this.passengerarry.findIndex(p=>(p.id===pupdat.id))
    this.passengerarry[getindex]=pupdat
    return of(`Passenger Data Updated Successfully!!!`)
  }

onremovepass(rid:number):Observable<string>{
  let getindex = this.passengerarry.findIndex(t=>t.id===rid)
  let removid = this.passengerarry.splice(getindex,1)
  return of (`Passenger Removed ${removid[0].id} Successfully!!!`)
}


}
