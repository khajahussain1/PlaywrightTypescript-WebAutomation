import { When } from "@cucumber/cucumber";
import { ProductPage } from "../pages/ProductPage";
import { CustomWorld } from "../support/world";

let productPage: ProductPage;

When('User adds product to cart',async function(this: CustomWorld){
productPage =new ProductPage(this.page);

await productPage.addBackpack();

await productPage.openCart();

});