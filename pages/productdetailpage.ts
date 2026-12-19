import {Page, Locator} from '@playwright/test'

export class ProductDetailPage
{
  
    page:Page;
    addToCartButton: Locator;
    cartIcon: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.addToCartButton = page.getByRole('button', {name: 'Add to cart'});
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async clickAddToCart()
    {
        await this.addToCartButton.click();
    }

    async clickCartIcon()
    {
        await this.cartIcon.click();
    }


}