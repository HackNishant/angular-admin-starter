import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { UiBreadcrumbItem } from '../../shared/models/ui-breadcrumb.model';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent implements OnInit, OnDestroy {
  menuOpen = false;
  breadcrumbs: UiBreadcrumbItem[] = [];

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly router: Router) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => this.updateBreadcrumbs());

    this.updateBreadcrumbs();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  private updateBreadcrumbs(): void {
    const url = this.router.url.split('?')[0];
    const crumbs: UiBreadcrumbItem[] = [{ label: 'Admin', link: ['/admin', 'dashboard'] }];

    if (url.includes('/admin/users')) {
      crumbs.push({ label: 'Users' });
    } else if (url.includes('/admin/settings')) {
      crumbs.push({ label: 'Settings' });
    } else {
      crumbs.push({ label: 'Dashboard' });
    }

    this.breadcrumbs = crumbs;
  }
}
