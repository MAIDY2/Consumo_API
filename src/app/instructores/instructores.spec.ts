import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructoresComponent } from './instructores';

describe('Instructores', () => {
  let component: InstructoresComponent;
  let fixture: ComponentFixture<InstructoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstructoresComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InstructoresComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
