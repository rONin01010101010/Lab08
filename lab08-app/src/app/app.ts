import { Component } from '@angular/core';
import { Heroes } from './heroes/heroes';
import { InputFormat } from './input-format';

@Component({
  selector: 'app-root',
  imports: [Heroes, InputFormat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Lab08 - 101487858';
}
