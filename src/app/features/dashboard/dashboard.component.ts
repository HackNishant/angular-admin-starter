import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  readonly stats = [
    { label: 'Open tasks', value: '12', hint: 'Last 7 days' },
    { label: 'Reports', value: '48', hint: 'Submitted' },
    { label: 'Active users', value: '6', hint: 'From mock directory' }
  ];
}
