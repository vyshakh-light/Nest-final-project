import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-moviedetails',
  imports: [],
  templateUrl: './moviedetails.html',
  styleUrl: './moviedetails.css',
})
export class Moviedetails implements OnInit {

product:any;

  constructor(private route:ActivatedRoute){}

  ngOnInit(){
    this.route.queryParams.subscribe(()=>{
      if(history.state&&history.state.product)
      {
        this.product=history.state.product;
      }
      else
      {
        
      }
    });
  }

}
