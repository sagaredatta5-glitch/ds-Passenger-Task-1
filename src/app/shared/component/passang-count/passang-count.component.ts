import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-passang-count',
  templateUrl: './passang-count.component.html',
  styleUrls: ['./passang-count.component.scss']
})
export class PassangCountComponent implements OnInit {

@Input() checkpass!:number
@Input() totlepass!:number


  constructor() { }

  ngOnInit(): void {
  }

}
