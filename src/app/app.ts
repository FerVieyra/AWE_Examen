import { Component, computed, inject, signal } from '@angular/core';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskControlsComponent, TaskFilter } from './components/task-controls/task-controls';
import { TaskCardComponent } from './components/task-card/task-card';
import { TaskService } from './services/task-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskControlsComponent, TaskCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  taskService = inject(TaskService);
  currentFilter = signal<TaskFilter>('all');
  filteredTasks = computed(() => {
    const tasks = this.taskService.tasks();
    const filter = this.currentFilter();

    if (filter === 'completed') {
      return tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
      return tasks.filter(task => !task.completed);
    }
    return tasks;
  });

  onFilterChange(filter: TaskFilter) {
    this.currentFilter.set(filter);
  }
}