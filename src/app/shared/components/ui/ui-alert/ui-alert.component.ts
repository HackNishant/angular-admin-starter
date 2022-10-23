import { Component, Input } from '@angular/core';

export type UiAlertVariant = 'info' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'app-ui-alert',
  templateUrl: './ui-alert.component.html',
  styleUrls: ['./ui-alert.component.scss']
})
export class UiAlertComponent {
  @Input() variant: UiAlertVariant = 'info';
  @Input() title = '';

  get icon(): string {
    switch (this.variant) {
      case 'success':
        return 'OK';
      case 'warning':
        return '!';
      case 'danger':
        return '!!';
      default:
        return 'i';
    }
  }
}
