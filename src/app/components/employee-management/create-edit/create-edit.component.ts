import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-edit.component.html',
  styleUrl: './create-edit.component.css'
})
export class CreateEditComponent {
  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      maritalStatus: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      altPhone: [''],
      address: ['', Validators.required],
      emergencyContact: [''],
      employeeCode: ['', Validators.required],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      dateOfJoining: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      console.log('Form Submitted:', this.employeeForm.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
