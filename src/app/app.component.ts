import { Component } from '@angular/core';

@Component({
  selector: 'app-comp-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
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

  btnMouseOver(){
    console.log("You are hovering over the button")
  }
}
