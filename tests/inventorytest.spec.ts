import {expect} from '@playwright/test'
import {test} from '../fixtures/loginfixture'
import { LoginPage } from '../pages/loginpage'
import { InventoryPage } from '../pages/inventorypage'
import userinfo from '../testdata/userinfo.json'

test('Inventory Test' , async ({loggedinpage})=>{

    //const login = new LoginPage(page);
    //await login.openApplication();
    //await login.doLogin(userinfo[0].username, userinfo[0].password);
    
    await loggedinpage.goto('https://www.saucedemo.com/inventory.html')

    const inventory = new InventoryPage(loggedinpage);
    await inventory.clickProductTitle();
    await loggedinpage.waitForTimeout(5000);

})