import { Component } from '@angular/core';
import { Banner } from "../../component/banner/banner";
import { Carousal } from '../../component/carousal/carousal';

@Component({
  selector: 'app-home',
  imports: [Banner,Carousal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
