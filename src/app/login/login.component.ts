import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'app-login',
    standalone: true,
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    imports: [CommonModule,FormsModule]
})
export class LoginComponent {
    errorMessage: string = '';

    constructor(private router: Router) { }

    ngOnInit() {
        if (!localStorage.getItem('user')) {
            localStorage.setItem('user', JSON.stringify({ username: 'adminonly', password: 'onlyadmin@112769' }));
        }

        if (localStorage.getItem('isLoggedIn') === 'true') {
            this.router.navigate(['/home']);
        }
    }

    onLogin(form: NgForm) {
        const username = form.value.username;
        const password = form.value.password;
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

        if (storedUser.username === username && storedUser.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            alert('Login successful!');
            this.router.navigate(['/home']);
        }
        else {
            this.errorMessage = 'Invalid username or password';
        }
    }
}
