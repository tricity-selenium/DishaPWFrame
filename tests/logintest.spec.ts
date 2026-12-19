import {expect} from '@playwright/test'
import {test} from '../fixtures/loginfixture'
import { LoginPage } from '../pages/loginpage'
import userinfo from '../testdata/userinfo.json'

test('Login Test' , async ({loggedinpage})=>{

   /* const login = new LoginPage(page);
    await login.openApplication();
    await login.doLogin(userinfo[0].username, userinfo[0].password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')*/

    await loggedinpage.goto('https://www.saucedemo.com/inventory.html')

    await loggedinpage.waitForTimeout(5000);

})