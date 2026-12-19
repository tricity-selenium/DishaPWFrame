import {test as base, Page} from '@playwright/test'
import {LoginPage} from '../pages/loginpage'
import userinfo from '../testdata/userinfo.json'


type MyFixture=
{
    loggedinpage: Page;
}

export const test = base.extend<MyFixture>({

    loggedinpage: async({page}, use)=>{
           
            const login = new LoginPage(page);
            await login.openApplication();
            await login.doLogin(userinfo[0].username, userinfo[0].password);
            await use(page);
          
    }
})