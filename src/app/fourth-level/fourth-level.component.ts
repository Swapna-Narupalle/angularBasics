import { Component, ContentChild, ElementRef, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-fourth-level',
  templateUrl: './fourth-level.component.html',
  styleUrls: ['./fourth-level.component.css']
})
export class FourthLevelComponent {
  // @viewChild
  @ViewChild('studentName') txtuserFirstName: ElementRef<any>;
  @ViewChild('percentage') parastupercentage: ElementRef<any>;

  //ContentChild
  @ContentChild('txtCollegeName') txtCollege: ElementRef<any>;
  @ContentChild('txtCourseName') txtCourse: ElementRef<any>;
  @ContentChild('txtBranchName') txtBranch: ElementRef<any>;

  btnClick() {
    // console.log(this.txtuserFirstName);
    // console.log(this.parastupercentage);
    console.log(this.txtuserFirstName.nativeElement.value);
    console.log(this.parastupercentage.nativeElement.innerText);

    console.log(this.txtCollege.nativeElement.innerText);
    console.log(this.txtCourse.nativeElement.innerText);
    console.log(this.txtBranch.nativeElement.innerText);
  }


  //ng-container and TemplateRef
  numbers = [1, 2, 3, 4, 5];
  @ViewChild('SampleText', {read: TemplateRef}) sampleTemplate:TemplateRef<any>;
  @ViewChild('container', {read: ViewContainerRef}) container:ViewContainerRef;
  btnClick1(){
    //console.log(this.sampleTemplate);
    //this.container.insert(this.sampleTemplate.createEmbeddedView(null));
    this.container.insert(this.sampleTemplate.createEmbeddedView({'PrincipalName': "Rushi Keshava Reddy"}));
  }
  


}
