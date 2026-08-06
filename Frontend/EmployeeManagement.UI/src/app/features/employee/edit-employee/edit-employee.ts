import { Component, inject, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { UpdateEmployeeRequest } from '../../../models/update-employee-request';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';

@Component({
  selector: 'app-edit-employee',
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
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css',
})
export class EditEmployee implements OnInit {
  employeeId!: number;
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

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

  loadEmployee(id: number): void {

    this.employeeService.getEmployeeById(id).subscribe({
      next: (employee) => {

        this.employeeForm.patchValue({
          firstName: employee.firstName,
          lastName: employee.lastName,
          email: employee.email,
          salary: employee.salary,
          dateOfJoining: new Date(employee.dateOfJoining),
          isActive: employee.isActive
        });

      },
      error: (error) => {

        console.error('Failed to load employee:', error);

      }
    });
  }

  updateEmployee(): void {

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

    const request: UpdateEmployeeRequest = {
      firstName: this.employeeForm.value.firstName!,
      lastName: this.employeeForm.value.lastName!,
      email: this.employeeForm.value.email!,
      salary: this.employeeForm.value.salary!,
      dateOfJoining: formattedDate,
      isActive: this.employeeForm.value.isActive!
    };

    this.employeeService
      .updateEmployee(this.employeeId, request)
      .subscribe({
        next: (response) => {
          console.log('Employee updated:', response);

          this.snackBar.open('Employee updated successfully!', 'Close', {
            duration: 3000,
          });
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.snackBar.open('Failed to update employee.', 'Close', {
            duration: 3000,
          });
          console.error('Failed to update employee:', error);
        }
      });
  }

  cancel(): void {
    this.router.navigate(['/dashboard']);
  }
  
  ngOnInit(): void {
    this.employeeId =
      Number(this.route.snapshot.paramMap.get('id'));

    this.loadEmployee(this.employeeId);
  }
}