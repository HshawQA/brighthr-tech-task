import { expect } from '@playwright/test'; 
import { test } from '../src/fixture/testFixture'; 

test.describe('Build Version', { tag: ['@SmokeTest1', '@Regression', '@e2e', '@Versioncheck'] }, () => {
  test.setTimeout(60000);

  test(`Create a new Employee`, async ({ loginPage, employeePage }) => {
    
    const shortId1 = Date.now().toString().slice(-6);
    const uniqueFirstNameEmployee1 = `user${shortId1}`;
    const uniqueEmailEmployee1 = `user+${shortId1}@example.com`;

    const shortId2 = (Date.now() + 1).toString().slice(-6);
    const uniqueFirstNameEmployee2 = `user${shortId2}`;
    const uniqueEmailEmployee2 = `user+${shortId2}@example.com`;

    await test.step('I log into the BrightHR Application', async () => {
      await loginPage.navigateTo(); 
      await loginPage.enterCredentialsAndClickLogin('qaAutomationTechTask@grr.la', 'A1234567890-');
    });

    await test.step(`I open the create Employee popup and add an employee`, async () => {
      await employeePage.clickEmployeeTab();
      await employeePage.clickAddEmployee();
      await employeePage.completeEmployeeForm(uniqueFirstNameEmployee1, 'Smith', uniqueEmailEmployee1, '123-456-7890', '2023-01-01', 'Software Engineer');
      await employeePage.clickSaveNewEmployee();
      await employeePage.clickCloseCreateNewEmployeePopup();
    });

    await test.step(`I open the create Employee popup and add another employee`, async () => {
      await employeePage.clickEmployeeTab();
      await employeePage.clickAddEmployee();
      await employeePage.completeEmployeeForm(uniqueFirstNameEmployee2, 'Smith', uniqueEmailEmployee2, '123-456-7890', '2023-01-01', 'Software Engineer');
      await employeePage.clickSaveNewEmployee();
      await employeePage.clickCloseCreateNewEmployeePopup();
    });

    await test.step(`I search for the first new employee and I should see it displayed in the results`, async () => {
      await employeePage.searchForEmployee(uniqueFirstNameEmployee1);
      const fullName = `${uniqueFirstNameEmployee1} Smith`;
      const isEmployeeDisplayed = await employeePage.isEmployeeDisplayed(fullName);
      expect(isEmployeeDisplayed).toBe(true);
    });

    await test.step(`I search for the second new employee and I should see it displayed in the results`, async () => {
      await employeePage.searchForEmployee(uniqueFirstNameEmployee2);
      const fullName = `${uniqueFirstNameEmployee2} Smith`;
      const isEmployeeDisplayed = await employeePage.isEmployeeDisplayed(fullName);
      expect(isEmployeeDisplayed).toBe(true);
    });
  });
});