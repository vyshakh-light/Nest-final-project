import { Component } from '@angular/core';
import { Banner2 } from "../../component/banner2/banner2";
import { Aboutinfo } from "../../component/aboutinfo/aboutinfo";

@Component({
  selector: 'app-about',
  imports: [Banner2, Aboutinfo],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

}
