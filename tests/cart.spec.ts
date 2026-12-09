import { test, expect } from '../fixtures/test-fixtures';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart', () => {
  test('added product appears in the cart', { tag: '@smoke' }, async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toHaveText('1');

    await loggedInInventory.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.itemNames).toHaveText([BACKPACK]);
  });

  test('removing one of two products keeps the other', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await loggedInInventory.addToCart(BIKE_LIGHT);
    await expect(loggedInInventory.cartBadge).toHaveText('2');

    await loggedInInventory.openCart();
    await cartPage.removeItem(BACKPACK);

    await expect(cartPage.itemNames).toHaveText([BIKE_LIGHT]);
    await expect(loggedInInventory.cartBadge).toHaveText('1');
  });

  test('cart badge disappears when the last product is removed', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toBeVisible();

    await loggedInInventory.removeFromCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toBeHidden();
  });
});
