import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-test-ui',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './test-ui.component.html',
  styleUrls: ['./test-ui.component.scss']
})
export class TestUiComponent {
  name: string = '';

  sayHello() {
    alert(`Hello, ${this.name || 'Guest'}!`);
  }
}