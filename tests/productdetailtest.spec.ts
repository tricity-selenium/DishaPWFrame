import {expect} from '@playwright/test'
import {test} from '../fixtures/loginfixture'
import { LoginPage } from '../pages/loginpage'
import { InventoryPage } from '../pages/inventorypage'
import { ProductDetailPage } from '../pages/productdetailpage'
import userinfo from '../testdata/userinfo.json'


test('ProductDetail Test' , async ({loggedinpage})=>{

    //const login = new LoginPage(page);
    //await login.openApplication();
    //await login.doLogin(userinfo[0].username, userinfo[0].password);
    
    await loggedinpage.goto('https://www.saucedemo.com/inventory.html')

    const inventory = new InventoryPage(loggedinpage);
    await inventory.clickProductTitle();

    const productdetail = new ProductDetailPage(loggedinpage);
    await productdetail.clickAddToCart();
    await productdetail.clickCartIcon();

    await loggedinpage.waitForTimeout(5000);

})