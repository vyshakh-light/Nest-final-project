import { Component } from '@angular/core';
import { Banner3 } from "../../component/banner3/banner3";
import { Form } from "../../component/form/form";

@Component({
  selector: 'app-contact',
  imports: [Banner3, Form],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

}
