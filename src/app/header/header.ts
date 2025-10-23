import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
scrollTo(id: string) {
    //this.scroller.scrollToAnchor("targetGreen");
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth", 
      block: "start",
      inline: "nearest"
    });
  }
}
