import { Page, Locator } from '@playwright/test'; 

export class EmployeePage {
    readonly page: Page;
    readonly btnAddEmployee: Locator;
    readonly txtFirstName: Locator;
    readonly txtLastName: Locator;
    readonly txtEmail: Locator;
    readonly txtPhoneNumber: Locator;
    readonly txtStartDate: Locator;
    readonly txtJobTitle: Locator;
    readonly btnSaveNewEmployee: Locator;
    readonly txtEmployeeSearch: Locator;
    readonly txtDate: Locator;
    readonly btnCloseCreateNewEmployeePopup: Locator;
    readonly btnEmployee: Locator;

    constructor( page: Page ) {
        this.page = page;
        this.btnAddEmployee = page.getByRole('button', { name: 'Add employee' });
        this.txtFirstName = page.getByRole('textbox', { name: 'First name' });
        this.txtLastName = page.getByRole('textbox', { name: 'Last name' }  );
        this.txtEmail = page.getByRole('textbox', { name: 'Email address' });   
        this.txtPhoneNumber = page.getByRole('textbox', { name: 'Phone number (optional)' });
        this.txtStartDate = page.getByText('Select date');
        this.txtDate = page.locator('.DayPicker-Day--today');
        this.txtJobTitle = page.getByRole('textbox', { name: 'Job title (optional)' });
        this.btnSaveNewEmployee = page.getByRole('button', { name: 'Save new employee' });
        this.txtEmployeeSearch = page.getByPlaceholder('Name or job title...');
        this.btnCloseCreateNewEmployeePopup = page.getByRole('button', { name: 'Close modal' });
        this.btnEmployee = page.getByTitle('Employees');
    }

    async clickEmployeeTab() {
        await this.btnEmployee.click();
        await this.page.getByRole('heading', { name: 'Employee hub' }).click();
    }

    async clickAddEmployee() {
        await this.btnAddEmployee.click();
    }

    async completeEmployeeForm( firstName: string, lastName: string, email: string, phoneNumber: string, startDate: string, jobTitle: string ) {
        await this.txtFirstName.fill( firstName );
        await this.txtLastName.fill( lastName );
        await this.txtEmail.fill( email );
        await this.txtPhoneNumber.fill( phoneNumber );
        await this.txtStartDate.click();
        await this.txtDate.click();
        await this.txtJobTitle.fill( jobTitle );
    }

    async clickSaveNewEmployee() {
        await this.btnSaveNewEmployee.click();
    }

    async clickCloseCreateNewEmployeePopup() {
        await this.btnCloseCreateNewEmployeePopup.click();
    }


    async searchForEmployee( employeeName: string ) {
        await this.txtEmployeeSearch.clear();
        await this.txtEmployeeSearch.fill( employeeName );
    }

    async isEmployeeDisplayed( employeeName: string ) {
        const employeeHeading = this.page.getByRole('heading', { name: employeeName });
        await employeeHeading.waitFor({ state: 'visible', timeout: 5000 });
        return await employeeHeading.isVisible();
    }
}