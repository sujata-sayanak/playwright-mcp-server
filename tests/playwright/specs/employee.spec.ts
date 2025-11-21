import { test, expect } from '@playwright/test';
import { EmployeePage } from '../pages/EmployeePage';
import { EmployeeCreatePage } from '../pages/EmployeeCreatePage';
import employeeData from '../testdata/employeeData.json';

test.describe('Employee flows', () => {
  test('create a new employee (smoke)', async ({ page }) => {
    const empPage = new EmployeePage(page);
    const empCreate = new EmployeeCreatePage(page);

    await empPage.goto();
    const before = await empPage.rowCount();

    await empCreate.goto();
    await empCreate.create(employeeData.validEmployee);

    await empPage.goto();
    const after = await empPage.rowCount();

    expect(after).toBeGreaterThanOrEqual(before + 1);
  });

  test('search for newly created employee', async ({ page }) => {
    const empPage = new EmployeePage(page);
    await empPage.goto();
    await empPage.search(employeeData.validEmployee.Name);
    const rows = await empPage.rowCount();
    expect(rows).toBeGreaterThanOrEqual(1);
  });
});
