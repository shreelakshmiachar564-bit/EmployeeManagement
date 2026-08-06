import { inject,Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../models/login-request';
import { Observable } from 'rxjs';

@Service()
export class AuthService {
    private http = inject(HttpClient);

    login(request: LoginRequest): Observable<any> {
        return this.http.post('https://localhost:7070/api/auth/login', request);
    }
    logout(): void {
        localStorage.removeItem('token');
    }
}
