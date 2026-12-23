import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DEMO_EMAIL, DEMO_PASSWORD, DemoSession } from '../demo-session';

@Component({
  selector: 'app-demo-login',
  imports: [FormsModule],
  templateUrl: './demo-login.page.html',
  styleUrl: './demo-login.page.css',
})
export class DemoLoginPage {
  private readonly session = inject(DemoSession);
  private readonly router = inject(Router);
  readonly demoEmail = DEMO_EMAIL;
  readonly demoPassword = DEMO_PASSWORD;
  readonly error = signal('');
  readonly showPassword = signal(false);
  email = '';
  password = '';

  fillDemo(): void {
    this.email = DEMO_EMAIL;
    this.password = DEMO_PASSWORD;
    this.error.set('');
  }

  submit(): void {
    if (!this.session.signIn(this.email, this.password)) {
      this.error.set('E-mail ou senha incorretos. Use os dados da conta de demonstração.');
      return;
    }
    this.router.navigateByUrl('/demo', { replaceUrl: true });
  }
}
