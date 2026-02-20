import { Component, output } from '@angular/core';

export type TaskFilter = 'all' | 'completed' | 'pending';

@Component({
  selector: 'app-task-controls',
  standalone: true,
  templateUrl: './task-controls.html',
  styleUrl: './task-controls.css'
})
export class TaskControlsComponent {
  filterChange = output<TaskFilter>();

  activeFilter: TaskFilter = 'all';

  setFilter(filter: TaskFilter) {
    this.activeFilter = filter;
    this.filterChange.emit(filter);
  }
}