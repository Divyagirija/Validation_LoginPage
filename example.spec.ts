import { Page,test, expect } from "@playwright/test";
import { LoginPageValidation } from "../page/LoginPageValidation";
test("valid creterial",async({page})=>{
    let validCreaterial=new LoginPageValidation(page);
    await validCreaterial.loginValidation("standard_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

})
test("inValid creterial",async({page})=>{
    let validCreaterial=new LoginPageValidation(page);
    await validCreaterial.loginValidation("standard_user","****");
    await expect(page).toHaveURL("https://www.saucedemo.com/");

})
test("emptyField creterial",async({page})=>{
    let validCreaterial=new LoginPageValidation(page);
    await validCreaterial.loginValidation("","secret_sauce");
   await expect(page.getByRole("alert"))
    .toContainText("Username is required");
    await expect(page).toHaveURL("https://www.saucedemo.com/");

})