import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemCardComponent } from './item-card';
import { Component, Directive, Input, Pipe, PipeTransform } from '@angular/core';
import { WebItem } from '../shared/models/item.model';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';

describe('ItemCardComponent', () => {
  let fixture: ComponentFixture<ItemCardComponent>;
  let component: ItemCardComponent;

  const item: WebItem = {
    id: 42,
    title: 'Test Title',
    description: 'Very long description that will be shortened.',
    image: 'test.png',
    difficulty: 'advanced'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [
        ItemCardComponent,
        HoverHighlightStubDirective,
        RouterLinkStubDirective,
        TruncatePipeStub
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemCardComponent);
    component = fixture.componentInstance;
    component.item = item;

    fixture.detectChanges();
  });

  it('should show title, image and truncated description', () => {
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h3')?.textContent).toContain('Test Title');

    const img = el.querySelector('img') as HTMLImageElement;
    expect(img.src).toContain('test.png');

    expect(el.querySelector('p')?.textContent).toContain('Very long ...');
  });

  it('should apply advanced class', () => {
    const card = fixture.nativeElement.querySelector('.card');
    expect(card.classList).toContain('advanced');
  });

  it('routerLink should be /items/:id', () => {
    const linkDebug = fixture.debugElement.query(By.directive(RouterLinkStubDirective));
    const dir = linkDebug.injector.get(RouterLinkStubDirective);

    expect(dir.linkParams).toEqual(['/items', 42]);
  });
});
