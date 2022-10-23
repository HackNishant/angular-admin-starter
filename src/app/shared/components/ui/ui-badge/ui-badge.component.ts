import { Component, HostBinding, Input } from '@angular/core';

export type UiBadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'app-ui-badge',
  templateUrl: './ui-badge.component.html',
  styleUrls: ['./ui-badge.component.scss']
})
export class UiBadgeComponent {
  @Input() variant: UiBadgeVariant = 'neutral';

  @HostBinding('class')
  get hostClass(): string {
    return `ui-badge ui-badge--${this.variant}`;
  }
}
