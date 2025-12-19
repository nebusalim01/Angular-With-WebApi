import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectdetailsComponent } from './selectdetails.component';

describe('SelectdetailsComponent', () => {
  let component: SelectdetailsComponent;
  let fixture: ComponentFixture<SelectdetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectdetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
