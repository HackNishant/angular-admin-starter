import { Component } from '@angular/core';

interface AppSettingsForm {
  appName: string;
  timezone: string;
  emailAlerts: boolean;
}

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  model: AppSettingsForm = {
    appName: 'Internal Admin',
    timezone: 'UTC',
    emailAlerts: true
  };

  saved = false;

  readonly timezones = ['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London'];

  save(): void {
    this.saved = true;
    window.setTimeout(() => {
      this.saved = false;
    }, 2000);
  }

  resetMock(): void {
    this.model = {
      appName: 'Internal Admin',
      timezone: 'UTC',
      emailAlerts: true
    };
  }
}
