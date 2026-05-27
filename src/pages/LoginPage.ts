import { Page, Locator } from '@playwright/test'; 

export class LoginPage {
    readonly page: Page;
    readonly txtUsername: Locator;
    readonly txtPassword: Locator;
    readonly btnLogin: Locator;

    constructor( page: Page ) {
        this.page = page;
        this.txtUsername = page.getByRole('textbox', { name: 'Email address' });
        this.txtPassword = page.getByRole('textbox', { name: 'Password visibility' });
        this.btnLogin = page.getByTestId('login-button');
    }

    async navigateTo() {
        await this.page.goto( 'https://sandbox-app.brighthr.com/' );
    }

    async enterCredentialsAndClickLogin( username: string, password: string ) {
        await this.txtUsername.fill( username );
        await this.txtPassword.fill( password );
        await this.btnLogin.click();
    }
}