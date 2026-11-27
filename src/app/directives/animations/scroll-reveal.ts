import { AfterViewInit, Directive, ElementRef, inject, OnDestroy, signal } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  host: {
    '[class.is-visible]': 'isVisible()',
  },
})
export class ScrollReveal implements AfterViewInit, OnDestroy {
  isVisible = signal(false);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngAfterViewInit() {
    if (typeof IntersectionObserver === 'undefined') {
      this.isVisible.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.isVisible.set(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );

    this.observer.observe(this.element.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
