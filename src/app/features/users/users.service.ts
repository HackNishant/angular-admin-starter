import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { AdminUser, UserListScope } from '../../models/user.model';

const MOCK_ACTIVE: AdminUser[] = [
  {
    id: '1',
    name: 'Jordan Lee',
    email: 'jordan.lee@example.com',
    role: 'Editor',
    lastActive: '2022-11-02'
  },
  {
    id: '2',
    name: 'Sam Rivera',
    email: 'sam.rivera@example.com',
    role: 'Viewer',
    lastActive: '2022-10-28'
  },
  {
    id: '3',
    name: 'Casey Ng',
    email: 'casey.ng@example.com',
    role: 'Admin',
    lastActive: '2022-11-05'
  },
  {
    id: '4',
    name: 'Morgan Patel',
    email: 'morgan.patel@example.com',
    role: 'Viewer',
    lastActive: '2022-10-19'
  },
  {
    id: '5',
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
    role: 'Editor',
    lastActive: '2022-11-01'
  },
  {
    id: '6',
    name: 'Riley Brooks',
    email: 'riley.brooks@example.com',
    role: 'Viewer',
    lastActive: '2022-09-30'
  }
];

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  /** Small delay so the loading state is visible during local dev. */
  private readonly mockLatencyMs = 450;

  list(scope: UserListScope): Observable<AdminUser[]> {
    const rows = scope === 'active' ? MOCK_ACTIVE : [];
    return of(rows).pipe(
      delay(this.mockLatencyMs),
      map((users) => [...users])
    );
  }
}
