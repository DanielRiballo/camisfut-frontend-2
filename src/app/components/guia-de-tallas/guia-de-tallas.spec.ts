import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuiaDeTallas } from './guia-de-tallas';

describe('GuiaDeTallas', () => {
  let component: GuiaDeTallas;
  let fixture: ComponentFixture<GuiaDeTallas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuiaDeTallas],
    }).compileComponents();

    fixture = TestBed.createComponent(GuiaDeTallas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
