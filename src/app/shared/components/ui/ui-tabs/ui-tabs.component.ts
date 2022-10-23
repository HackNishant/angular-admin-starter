import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UiTabItem } from '../../../models/ui-tab.model';

@Component({
  selector: 'app-ui-tabs',
  templateUrl: './ui-tabs.component.html',
  styleUrls: ['./ui-tabs.component.scss']
})
export class UiTabsComponent {
  @Input() tabs: UiTabItem[] = [];
  @Input() activeId = '';
  @Output() readonly tabChange = new EventEmitter<string>();

  select(id: string): void {
    if (id === this.activeId) {
      return;
    }
    this.tabChange.emit(id);
  }
}
