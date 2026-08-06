import { Component, inject, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatSortModule,MatSort} from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule,MatPaginator } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DatePipe,CurrencyPipe } from '@angular/common';

import { EmployeeService } from '../../../services/employee.service';
import { Employee } from '../../../models/employee';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-employee-list',
  imports: [MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTooltipModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatDialogModule,
    DatePipe,
    CurrencyPipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit,AfterViewInit {
  displayedColumns: string[] = [
    'id',
    'firstName',
    'lastName',
    'email',
    'salary',
    'dateOfJoining',
    'status',
    'actions'
  ];

  private employeeService = inject(EmployeeService);
  dataSource = new MatTableDataSource<Employee>([]);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  ngOnInit(): void {
    this.loadEmployees();
  }

  @ViewChild(MatSort)
  sort!: MatSort;

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        console.log(response);
        this.dataSource.data = response;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  addEmployee(): void {
    this.router.navigate(['/employees/add']);
  }

  editEmployee(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  deleteEmployee(id: number): void {

    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '400px',

      data: {
        title: 'Delete Employee',
        message: 'Are you sure you want to delete this employee?'
      }
    });

    dialogRef.afterClosed().subscribe((confirmed) => {

      if (!confirmed) {
        return;
      }

      this.employeeService.deleteEmployee(id).subscribe({

        next: () => {

          this.snackBar.open(
            'Employee deleted successfully',
            'Close',
            {
              duration: 3000
            }
          );

          this.loadEmployees();
        },

        error: (error) => {

          console.error(
            'Failed to delete employee:',
            error
          );

          this.snackBar.open(
            'Failed to delete employee',
            'Close',
            {
              duration: 3000
            }
          );

        }

      });

    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
