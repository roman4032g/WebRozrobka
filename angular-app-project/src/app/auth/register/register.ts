import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
})
export class RegisterComponent {

  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  submit() {
    this.auth.register({ email: this.email, password: this.password })
      .subscribe({
        next: () => alert('Реєстрація успішна!'),
        error: () => alert('Помилка реєстрації')
      });
  }
}
