import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovelCardComponent } from './novel-card.component';
import { Novel } from '../../core/models/novel.model';

describe('NovelCardComponent', () => {
  let component: NovelCardComponent;
  let fixture: ComponentFixture<NovelCardComponent>;

  const mockNovel: Novel = {
    id: 1,
    slug: 'test-novel',
    title: 'Test Novel',
    coverImage: 'test.jpg',
    tags: ['Fantasy', 'Adventure'],
    synopsis: 'Test synopsis',
    wordCount: 100000,
    status: 'Ongoing',
    totalChapters: 10,
    lastUpdated: '2025-01-01',
    genreSlugs: ['fantasy']
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovelCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NovelCardComponent);
    component = fixture.componentInstance;
    component.novel = mockNovel;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display novel title', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h3').textContent).toContain('Test Novel');
  });
});
