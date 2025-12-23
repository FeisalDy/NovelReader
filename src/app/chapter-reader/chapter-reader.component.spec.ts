import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChapterReaderComponent } from './chapter-reader.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('ChapterReaderComponent', () => {
  let component: ChapterReaderComponent;
  let fixture: ComponentFixture<ChapterReaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterReaderComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ slug: 'shadow-of-the-ancients', chapterNumber: '1' })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterReaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
