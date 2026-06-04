import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tasks = signal<Task[]>([])
  title = signal('')
  deleteTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id))
  }
  addTask() {
    const taskTitle = this.title().trim();

    if (taskTitle) {
      this.tasks.update((item) => (
        [...item, { id: Date.now(), title: taskTitle, completed: false }]
      ))
      this.title.set('');
    }

  }
}
