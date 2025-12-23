import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GenreComponent } from './genre.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('GenreComponent', () => {
  let component: GenreComponent;
  let fixture: ComponentFixture<GenreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenreComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ slug: 'fantasy' }),
            queryParams: of({ page: 1 })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GenreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
