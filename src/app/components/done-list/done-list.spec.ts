import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoneList } from './done-list';

describe('DoneList', () => {
  let component: DoneList;
  let fixture: ComponentFixture<DoneList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoneList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoneList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
