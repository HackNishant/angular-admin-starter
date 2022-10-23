import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-ui-paginator',
  templateUrl: './ui-paginator.component.html',
  styleUrls: ['./ui-paginator.component.scss']
})
export class UiPaginatorComponent {
  @Input() page = 1;
  @Input() pageSize = 10;
  @Input() total = 0;
  @Output() readonly pageChange = new EventEmitter<number>();

  get start(): number {
    if (this.total === 0) {
      return 0;
    }
    return (this.page - 1) * this.pageSize + 1;
  }

  get end(): number {
    return Math.min(this.page * this.pageSize, this.total);
  }

  get canPrev(): boolean {
    return this.page > 1;
  }

  get canNext(): boolean {
    return this.page * this.pageSize < this.total;
  }

  prev(): void {
    if (this.canPrev) {
      this.pageChange.emit(this.page - 1);
    }
  }

  next(): void {
    if (this.canNext) {
      this.pageChange.emit(this.page + 1);
    }
  }
}
