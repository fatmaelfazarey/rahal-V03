import { ViewportScroller } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { Router, RouterOutlet,NavigationEnd } from '@angular/router';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

//   {
//   title = 'rahal-v01';
//   constructor(
//     private router: Router,
//     private ViewportScroller: ViewportScroller
//   ) { }
// }

  title = 'Rahhal';

  constructor(
    private router: Router,
    private viewportScroller: ViewportScroller
  ) { }

  ngOnInit() {
    AOS.init({
      once: false,
      mirror: true,
      startEvent: 'load'
    });
    document.addEventListener('DOMContentLoaded', () => {
      AOS.refresh();
    });
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.viewportScroller.scrollToPosition([0, 0]);
      }
    });
  }
}

