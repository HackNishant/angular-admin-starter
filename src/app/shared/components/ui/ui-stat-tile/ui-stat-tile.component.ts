import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-stat-tile',
  templateUrl: './ui-stat-tile.component.html',
  styleUrls: ['./ui-stat-tile.component.scss']
})
export class UiStatTileComponent {
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() hint = '';
}
