import { Component } from '@angular/core';

@Component({
  selector: 'app-firstlevel',
  templateUrl: './firstlevel.component.html',
  styleUrls: ['./firstlevel.component.css']
})

export class FirstlevelComponent {
//string interpolation
  Name = 'Swapna';
  SirName = 'Narupalle';

  getCourseName(){
    return "AngularBasics";
  }

  //property data binding
  StudentCourse = "BTech";
  inputType = "checkbox";
  isDisabled = true;

  /*Event binding*/
  btnClick(){
    console.log("Button Clicked")
  }

  // btnMouseOver(){
  //   console.log("You are hovering over the button");
  // }
  
  btnMouseOver(event:MouseEvent){
    console.log(event);
    let element1 = event.target as HTMLButtonElement;
    let data1 = element1.value;
    console.log(data1);
    console.log("You are hovering over the button");
  }
  
   //  KeyboardEvent
  //  HTMLInputElement
  //  HTMLButtonElement

  //$event
  // captureData(eventDetails:any){
  //   // console.log("Data Captured");
  //   console.log(eventDetails);
  //   console.log(eventDetails.target.value);
  // }

  captureData(eventDetails:KeyboardEvent, status:string){
      // console.log(eventDetails);
       let element = eventDetails.target as HTMLInputElement;
       let data = element.value;
       //console.log(data);

       if(data == "Swapna"){
        console.log("Now, You are Admin!!!");
       }
       
  }
  
  testvalue = "Enter your name";
  
  //ngModel
  sName = "Swapna";
  isChecked = true;
  selectedValue = 3;
  drpChange(){
    console.log("You changed the value");
  }

  modelChange($event:any){
    console.log($event);
  }

  stuName = "Rushi";
}
