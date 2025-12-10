
import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true
})
export class HoverHighlightDirective {
  @Input('appHoverHighlight') hoverColor = '#f0f8ff';
  private originalBg = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter') onEnter() {

    this.originalBg = this.el.nativeElement.style.backgroundColor || '';
    this.renderer.setStyle(this.el.nativeElement, 'boxShadow', '0 6px 25px rgba(1,2,3,3.12)');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-12px)');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 150ms ease-in-out');
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.hoverColor);
  }

  @HostListener('mouseleave') onLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'boxShadow', '');
    this.renderer.setStyle(this.el.nativeElement, 'transform', '');
    this.renderer.setStyle(this.el.nativeElement, 'transition', '');
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.originalBg);
  }
}
