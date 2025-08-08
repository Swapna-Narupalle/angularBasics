import { Component } from '@angular/core';

@Component({
  selector: 'app-second-level',
  templateUrl: './second-level.component.html',
  styleUrls: ['./second-level.component.css']
})

export class SecondLevelComponent {
  empName = 'Swapna Narupalle';
  //divColor = "green"; 
  divColor = 'palevioletred';
  divFontSize = "32px";

  changeColor(){
    this.divColor = 'yellow';
    this.divFontSize = '20px';
  }

  resetColor(){
    this.divColor = 'palevioletred';
    this.divFontSize = "32px";
  }

  otherColor(){
    this.divColor = 'green';
    this.divFontSize = "40px";
  }

  //2)ngClass
  isStatus = false;
  divColor1 = 'gold';
  changePara(){
    //this.isStatus = !false;//only one time
    //this.isStatus = !this.isStatus; //for multiple times click
    // setTimeout(()=>{
    //   this.isStatus = !this.isStatus;
    // },2000);

    // setInterval(()=>{
    //   this.isStatus = !this.isStatus;
    // },3000);
  }

}
