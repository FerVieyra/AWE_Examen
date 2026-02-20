import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../interfaces/task';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCardComponent {
  task = input.required<Task>();
  toggle = output<string>(); 

  onToggle() {
    this.toggle.emit(this.task().id.toString());
  }
}