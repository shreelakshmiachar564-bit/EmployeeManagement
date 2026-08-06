import { Component,inject } from '@angular/core';
import {ReactiveFormsModule,FormControl,FormGroup,Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../../services/employee.service';
import { CreateEmployeeRequest } from '../../../models/create-employee-request';

@Component({
  selector: 'app-add-employee',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatCardModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule
  ],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  private employeeService = inject(EmployeeService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  saveEmployee(): void {

  if (this.employeeForm.invalid) {
    this.employeeForm.markAllAsTouched();
    return;
  }
  const selectedDate = this.employeeForm.value.dateOfJoining;

  if (!selectedDate) {
    return;
  }
  const formattedDate =
    `${selectedDate.getFullYear()}-` +
    `${String(selectedDate.getMonth() + 1).padStart(2, '0')}-` +
    `${String(selectedDate.getDate()).padStart(2, '0')}`;

  const request: CreateEmployeeRequest = {
    firstName: this.employeeForm.value.firstName!,
    lastName: this.employeeForm.value.lastName!,
    email: this.employeeForm.value.email!,
    salary: this.employeeForm.value.salary!,
    dateOfJoining: formattedDate,
    isActive: this.employeeForm.value.isActive!
  };

  this.employeeService.addEmployee(request).subscribe({
    next: (response) => {
      this.snackBar.open('Employee added successfully!', 'Close', {
        duration: 3000,
      });
      this.router.navigate(['/dashboard']);
    },
    error: (error) => {
      this.snackBar.open('Failed to add employee.', 'Close', {
        duration: 3000,
      });
      console.error('Failed to add employee:', error);
    }});
  }
  cancel(): void {
    this.router.navigate(['/dashboard']);
  }
  employeeForm = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.maxLength(100)
    ]),

    lastName: new FormControl('', [
      Validators.required,
      Validators.maxLength(100)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    salary: new FormControl(0, [
      Validators.required,
      Validators.min(0)
    ]),

    dateOfJoining: new FormControl<Date | null>(null, [
      Validators.required
    ]),

    isActive: new FormControl(true)
  });

}