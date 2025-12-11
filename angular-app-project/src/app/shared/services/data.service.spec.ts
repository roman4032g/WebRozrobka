

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DataService } from './data.service';
import { WebItem } from '../models/item.model';
import { of } from 'rxjs';

describe('DataService', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  const mockItems: WebItem[] = [
    { id: 1, title: 'One', description: 'Desc one', image: 'img1.png', difficulty: 'beginner' },
    { id: 2, title: 'Two', description: 'Desc two', image: 'img2.png', difficulty: 'advanced' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DataService]
    });

    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch items and push them to items$ (BehaviorSubject)', (done) => {
    service.getItems().subscribe(items => {
      expect(items).toEqual(mockItems);
    });

    const req = httpMock.expectOne('/items');
    expect(req.request.method).toBe('GET');
    req.flush(mockItems);

    service.items$.subscribe(items => {
      if (items.length) {
        expect(items).toEqual(mockItems);
        done();
      }
    });
  });

  it('should return [] on getItems error and not throw', (done) => {
    service.getItems().subscribe(items => {
      expect(items).toEqual([]);
      done();
    });

    const req = httpMock.expectOne('/items');
    req.flush({ message: 'error' }, { status: 500, statusText: 'Server Error' });
  });

  it('getItemById should return single item', (done) => {
    const single = mockItems[0];

    service.getItemById(1).subscribe(item => {
      expect(item).toEqual(single);
      done();
    });

    const req = httpMock.expectOne('/items/1');
    expect(req.request.method).toBe('GET');
    req.flush(single);
  });

  it('addItem should POST and refresh items (calls getItems)', (done) => {
    spyOn(service, 'getItems').and.returnValue(of(mockItems));

    const newItem: Omit<WebItem, 'id'> = {
      title: 'New',
      description: 'New desc',
      image: 'img3.png',
      difficulty: 'beginner'
    };

    service.addItem(newItem).subscribe(result => {
      expect(result).toBeTruthy();
      expect(service.getItems).toHaveBeenCalled();
      done();
    });

    const req = httpMock.expectOne('/items');
    expect(req.request.method).toBe('POST');
    req.flush({ ...newItem, id: 3 });

  });

});
