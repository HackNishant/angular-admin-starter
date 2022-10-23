import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LoadingComponent } from './components/loading/loading.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { UiButtonDirective } from './directives/ui-button.directive';
import { UiPageHeaderComponent } from './components/ui/ui-page-header/ui-page-header.component';
import { UiCardComponent } from './components/ui/ui-card/ui-card.component';
import { UiTabsComponent } from './components/ui/ui-tabs/ui-tabs.component';
import { UiBadgeComponent } from './components/ui/ui-badge/ui-badge.component';
import { UiAlertComponent } from './components/ui/ui-alert/ui-alert.component';
import { UiStatTileComponent } from './components/ui/ui-stat-tile/ui-stat-tile.component';
import { UiFormFieldComponent } from './components/ui/ui-form-field/ui-form-field.component';
import { UiAvatarComponent } from './components/ui/ui-avatar/ui-avatar.component';
import { UiBreadcrumbComponent } from './components/ui/ui-breadcrumb/ui-breadcrumb.component';
import { UiToolbarComponent } from './components/ui/ui-toolbar/ui-toolbar.component';
import { UiProgressBarComponent } from './components/ui/ui-progress-bar/ui-progress-bar.component';
import { UiPaginatorComponent } from './components/ui/ui-paginator/ui-paginator.component';

const UI_DECLARATIONS = [
  UiButtonDirective,
  UiPageHeaderComponent,
  UiCardComponent,
  UiTabsComponent,
  UiBadgeComponent,
  UiAlertComponent,
  UiStatTileComponent,
  UiFormFieldComponent,
  UiAvatarComponent,
  UiBreadcrumbComponent,
  UiToolbarComponent,
  UiProgressBarComponent,
  UiPaginatorComponent
];

@NgModule({
  declarations: [LoadingComponent, EmptyStateComponent, ...UI_DECLARATIONS],
  imports: [CommonModule, RouterModule, FormsModule],
  exports: [
    CommonModule,
    FormsModule,
    RouterModule,
    LoadingComponent,
    EmptyStateComponent,
    ...UI_DECLARATIONS
  ]
})
export class SharedModule {}
