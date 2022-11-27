import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AdminUser, UserListScope } from '../../models/user.model';
import { UiBadgeVariant } from '../../shared/components/ui/ui-badge/ui-badge.component';
import { UiTabItem } from '../../shared/models/ui-tab.model';
import { UsersService } from './users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit, OnDestroy {
  scope: UserListScope = 'active';
  loading = false;
  users: AdminUser[] = [];
  page = 1;
  readonly pageSize = 3;

  readonly userTabs: UiTabItem[] = [
    { id: 'active', label: 'Active' },
    { id: 'archived', label: 'Archived' }
  ];

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly usersService: UsersService) {}

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get pagedUsers(): AdminUser[] {
    const start = (this.page - 1) * this.pageSize;
    return this.users.slice(start, start + this.pageSize);
  }

  get total(): number {
    return this.users.length;
  }

  onTabChange(id: string): void {
    this.setScope(id as UserListScope);
  }

  onPageChange(next: number): void {
    this.page = next;
  }

  trackById(_index: number, row: AdminUser): string {
    return row.id;
  }

  roleVariant(role: string): UiBadgeVariant {
    const r = role.toLowerCase();
    if (r.includes('admin')) {
      return 'danger';
    }
    if (r.includes('editor')) {
      return 'info';
    }
    return 'neutral';
  }

  setScope(next: UserListScope): void {
    if (next === this.scope) {
      return;
    }
    this.scope = next;
    this.load();
  }

  private load(): void {
    this.loading = true;
    this.users = [];
    this.page = 1;
    this.usersService
      .list(this.scope)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (rows) => {
          this.users = rows;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
  }
}
