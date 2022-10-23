import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-progress-bar',
  templateUrl: './ui-progress-bar.component.html',
  styleUrls: ['./ui-progress-bar.component.scss']
})
export class UiProgressBarComponent {
  /** 0–100 */
  @Input() value = 0;
  @Input() label = '';

  get clamped(): number {
    return Math.max(0, Math.min(100, Math.round(this.value)));
  }
}
