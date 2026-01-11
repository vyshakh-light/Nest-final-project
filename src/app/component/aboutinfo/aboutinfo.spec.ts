import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aboutinfo } from './aboutinfo';

describe('Aboutinfo', () => {
  let component: Aboutinfo;
  let fixture: ComponentFixture<Aboutinfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aboutinfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aboutinfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
