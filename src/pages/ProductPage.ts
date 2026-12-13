import { Page } from "@playwright/test";

export class ProductPage {

constructor(
private page: Page
){}

backpack=
'[data-test="add-to-cart-sauce-labs-backpack"]';

cart=".shopping_cart_link";

async addBackpack() {

await this.page.click(
this.backpack
);

}

async openCart() {

await this.page.click(
this.cart
);

}
}