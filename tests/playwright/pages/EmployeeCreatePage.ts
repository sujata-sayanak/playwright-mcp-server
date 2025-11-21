import { Page } from '@playwright/test';

export interface EmployeeData {
  Name: string;
  Salary: number;
  DurationWorked: number;
  Grade: number;
  Email: string;
}

export class EmployeeCreatePage {
  readonly page: Page;
  readonly nameInput = 'input[name="Name"]';
  readonly salaryInput = 'input[name="Salary"]';
  readonly durationInput = 'input[name="DurationWorked"]';
  readonly gradeInput = 'input[name="Grade"]';
  readonly emailInput = 'input[name="Email"]';
  readonly createButton = 'text=Create';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/Employee/Create');
  }

  async create(employee: EmployeeData) {
    await this.page.fill(this.nameInput, employee.Name);
    await this.page.fill(this.salaryInput, String(employee.Salary));
    await this.page.fill(this.durationInput, String(employee.DurationWorked));
    await this.page.fill(this.gradeInput, String(employee.Grade));
    await this.page.fill(this.emailInput, employee.Email);
    await this.page.click(this.createButton);
  }
}
