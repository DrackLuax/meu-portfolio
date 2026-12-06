import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Rodape } from './rodape';

describe('Rodape', () => {
  let fixture: ComponentFixture<Rodape>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rodape],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Rodape);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the four contacts', () => {
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('.contato');
    expect(links.length).toBe(4);
  });
});
