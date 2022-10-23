import { Directive, HostBinding, Input } from '@angular/core';

export type UiButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

@Directive({
  selector: '[appUiButton]'
})
export class UiButtonDirective {
  @Input() variant: UiButtonVariant = 'secondary';
  @Input() size: 'sm' | 'md' = 'md';

  @HostBinding('class')
  get hostClasses(): string {
    return `ui-btn ui-btn--${this.variant} ui-btn--${this.size}`;
  }
}
