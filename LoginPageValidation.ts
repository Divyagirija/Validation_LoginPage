import {Page} from '@playwright/test';
export class LoginPageValidation{
    page:Page;
    constructor(page:Page){
        this.page=page;
    }

    async loginValidation(userName:string,Password:string){
        await this.page.goto("https://www.saucedemo.com/");
        await this.page.getByPlaceholder("Username").fill(userName);
         await this.page.getByPlaceholder("Password").fill(Password);
         await this.page.getByRole("button",{name:"Login"}).click()

    }
}