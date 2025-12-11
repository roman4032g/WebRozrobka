
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ItemListComponent } from './item-list';
import { ItemCardComponent } from '../item-card/item-card';
import { of } from 'rxjs';
import { DataService } from '../shared/services/data.service';
import { WebItem } from '../shared/models/item.model';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';

describe('ItemListComponent (integration)', () => {
  let fixture: ComponentFixture<ItemListComponent>;
  let component: ItemListComponent;

  const mockItems: WebItem[] = [
    { id: 1, title: 'A', description: 'a', image: 'a.png', difficulty: 'beginner' },
    { id: 2, title: 'B', description: 'b', image: 'b.png', difficulty: 'advanced' }
  ];


  const mockDataService = {
    items$: of(mockItems),
    filterItems: jasmine.createSpy('filterItems')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemListComponent, ItemCardComponent, RouterTestingModule],
      providers: [
        { provide: DataService, useValue: mockDataService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render item-card components for each item', () => {
    const cards = fixture.debugElement.queryAll(By.css('.card'));
    expect(cards.length).toBe(2);
  });

  it('should call filterItems on search change', () => {
    component.search = 'test';
    component.onSearchChange();
    expect(mockDataService.filterItems).toHaveBeenCalledWith('test');
  });
});
