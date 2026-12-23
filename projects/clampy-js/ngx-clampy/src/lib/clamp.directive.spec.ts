import { ElementRef, Renderer2, SecurityContext, SimpleChange } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { describe, expect, it, vi } from 'vitest';
import { ClampDirective } from './clamp.directive';

describe('ClampDirective', () => {
  it('preserves the original API and emits the original content when clamping', () => {
    const element = document.createElement('p');
    element.innerHTML = 'A long piece of content that needs truncation.';
    Object.defineProperty(element, 'clientHeight', { configurable: true, value: 20 });
    Object.defineProperty(element, 'scrollHeight', { configurable: true, value: 120 });
    element.style.lineHeight = '20px';
    element.style.fontSize = '16px';

    const renderer = {
      setStyle: (target: HTMLElement, property: string, value: string | number) => {
        target.style.setProperty(property, String(value));
      }
    } as unknown as Renderer2;
    const sanitizer = {
      sanitize: (_context: SecurityContext, value: string) => value
    } as unknown as DomSanitizer;
    const directive = new ClampDirective(new ElementRef(element), renderer, sanitizer);
    directive.clampy = 1;
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({
      getPropertyValue: (property: string) =>
        property === 'line-height' ? '20px' : property === 'font-size' ? '16px' : ''
    }) as CSSStyleDeclaration);

    let original = '';
    let isClamped = false;
    directive.originalContent.subscribe(value => (original = value));
    directive.isClamped.subscribe(value => (isClamped = value));

    directive.ngOnChanges({
      clampy: new SimpleChange(undefined, 1, true)
    });

    expect(original).toBe('A long piece of content that needs truncation.');
    expect(isClamped).toBe(true);
    expect(element.innerHTML.endsWith('…')).toBe(true);
  });
});
