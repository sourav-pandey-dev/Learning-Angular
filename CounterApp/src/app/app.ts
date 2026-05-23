import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  num:number = 0;
  increment(){
    this.num++;
  }
  decrement(){
    this.num--;
  }
  reset(){
    this.num = 0;
  }

  protected readonly title = signal('CounterApp');
}
