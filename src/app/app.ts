import {
  afterNextRender,
  assertInInjectionContext,
  Component,
  ElementRef,
  inject,
  signal,
} from '@angular/core';

function injectWidth() {
  assertInInjectionContext(injectWidth);

  const elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  const element = elementRef.nativeElement;
  const width = signal(0);

  afterNextRender({
    earlyRead: () => {
      const resizeObserver = new ResizeObserver(([entry]) => {
        const [size] = entry.contentBoxSize;
        console.log(size);

        width.set(size.inlineSize);
      });
      resizeObserver.observe(element);
    },
  });

  return width;
}

@Component({
  selector: 'app-root',
  imports: [],
  template: ` <h1>Width: {{ width() }}!</h1> `,
  styles: [
    `
      :host {
        display: grid;
      }
    `,
  ],
})
export class App {
  readonly width = injectWidth();
}
