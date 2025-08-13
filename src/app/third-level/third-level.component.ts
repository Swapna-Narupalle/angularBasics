import { Component } from '@angular/core';

@Component({
  selector: 'app-third-level',
  templateUrl: './third-level.component.html',
  styleUrls: ['./third-level.component.css']
})
export class ThirdLevelComponent {
  //structural directive

// 1)ngif 
  voterEligibility = true; 


  //2)Local ref

  //method defination
  // eventClick(element:HTMLParagraphElement){
  //   //console.log(element);
  //   console.log(element.innerText);
  //   if(element.innerText=="Are u eligible to vote?")
  //   {
  //     console.log("Yes, Iam eligible to vote");
  //   }
  //   else
  //   {
  //     console.log("No Answer...");
  //   }
  // }
  answer = "";
  eventClick(element:HTMLParagraphElement){
    //console.log(element);
    console.log(element.innerText);
    if(element.innerText=="Are u eligible to vote?")
    {
      this.answer = "Yes, Iam eligible to vote";
    }
    else
    {
      this.answer = "No answer";
    }
  }


  //using ngfor
  data = [
    "Swapna wrote her homework neatly.",
    "Swapna’s friends copied her homework.",
    "The sir will be fired for not supervising properly."
  ];


  areaDefaultValue=2;
  setValue = -1;
  data1=[
    "HSR Layout",
    "Marathalli",
    "BTM Layout"
  ]

  decideArea(){
    this.areaDefaultValue=this.setValue;
  }


  defaultValue = 482;
  columnNames =["empID", "empName"];

  data2 = [
    {empID:481, empName:"Swapna"},
    {empID:482, empName:"Divya"},
    {empID:483, empName:"Mouni"}
  ]

  //ngSwitch
  selectedValue = 3;
  defaultValue1=-2;
  studentevent(){
    this.selectedValue = this.defaultValue1;
  }

}
