import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Apiservice } from '../../apiservice';


@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
})
export class Card implements OnInit {
  cards: any[] = [];
  constructor(
    private apiservice: Apiservice,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit():void {
    this.apiservice.getFakeStoreItems().subscribe((data: any) => {
      this.cards = data.data;
      this.cdr.detectChanges();
    })
  }

  viewProductDetail(product: any) {
    this.router.navigate(['/product', product.id], { state: { product } });
  }
}