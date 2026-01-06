import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleLsitView } from './single-lsit-view';

describe('SingleLsitView', () => {
  let component: SingleLsitView;
  let fixture: ComponentFixture<SingleLsitView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleLsitView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleLsitView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
