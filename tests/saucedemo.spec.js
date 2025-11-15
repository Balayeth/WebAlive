const { test, expect } = require('@playwright/test');

test('Login, add product to cart, verify, logout', async ({ page }) => {
  // Open website
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add first product to cart
  const productLocator = page.getByText("Sauce Labs Backpack");
  await productLocator.click();
  const productName = await page.locator("//div[@data-test='inventory-item-name']").textContent();
  await page.click("//button[@id='add-to-cart']");
  
  // Go to cart
  await page.click("//a[@class='shopping_cart_link']");

  // Verify product name in cart
  const cartProduct = page.locator('.inventory_item_name').first();
  await expect(cartProduct).toHaveText(productName);

  // Logout
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
});