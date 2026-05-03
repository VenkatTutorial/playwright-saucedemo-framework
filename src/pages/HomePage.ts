import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly productList: Locator;
  readonly cartIcon: Locator;
  readonly burgerMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle   = page.locator('.title');
    this.productList = page.locator('.inventory_item');
    this.cartIcon    = page.locator('.shopping_cart_link');
    this.burgerMenu  = page.locator('#react-burger-menu-btn');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getProductCount(): Promise<number> {
    return await this.productList.count();
  }

  async clickCart(): Promise<void> {
    await this.clickElement(this.cartIcon);
  }
}