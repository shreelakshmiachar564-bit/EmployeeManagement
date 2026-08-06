import { Service ,inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {UpdateEmployeeRequest} from '../models/update-employee-request';

import { Employee } from '../models/employee';
import { CreateEmployeeRequest } from '../models/create-employee-request';
@Service()
export class EmployeeService {
    private http = inject(HttpClient);
    private apiUrl = 'https://localhost:7070/api/Employee';

    getEmployees(): Observable<Employee[]> {
        return this.http.get<Employee[]>(this.apiUrl);
    }

    addEmployee(request: CreateEmployeeRequest): Observable<Employee> {
        return this.http.post<Employee>(this.apiUrl, request);
    }

    getEmployeeById(id: number): Observable<Employee> {
        return this.http.get<Employee>(`${this.apiUrl}/${id}`);
    }

    updateEmployee(id: number,request: UpdateEmployeeRequest): Observable<Employee>{
        return this.http.put<Employee>(`${this.apiUrl}/${id}`,request);
    }

    deleteEmployee(id:number):Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
