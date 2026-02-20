import { Injectable, signal } from '@angular/core';
import { Task } from '../interfaces/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  id_number = 3;
  tasks = signal<Task[]>([]);

  constructor() { }

  addTask(task: Omit<Task, 'id'>) {
    const newTask: Task = {
      ...task,
      id: (this.id_number++).toString()
    };
    this.tasks.update((currentTasks) => [newTask, ...currentTasks]);
  }

  toggleTask(taskId: string) {
    this.tasks.update((currentTasks) => 
      currentTasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }
}
