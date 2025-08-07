import { Component } from '@angular/core';
import { TestUiComponent } from './test-ui/test-ui.component'; // ✅ correct import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TestUiComponent], // ✅ must match actual component
  template: `<app-test-ui></app-test-ui>`,
})
export class AppComponent {}

