import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { AddEmployee } from './features/employee/add-employee/add-employee';
import { EditEmployee } from './features/employee/edit-employee/edit-employee';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard]
    },
    {
        path: 'employees/add',
        component: AddEmployee,
        canActivate: [authGuard]
    },
    {
        path: 'employees/edit/:id',
        component: EditEmployee,
        canActivate: [authGuard]
    }
];
