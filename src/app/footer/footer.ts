import { formatDate } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  cuurentYear = formatDate(new Date(), 'yyyy', 'en-US')

  gotoTop() {
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
    });}

  scrollTo(id: string) {
    //this.scroller.scrollToAnchor("targetGreen");
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth", 
      block: "start",
      inline: "nearest"
    });
  }
}
