import { test, expect } from '../fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('shows six products', { tag: '@smoke' }, async ({ loggedInInventory }) => {
    await expect(loggedInInventory.items).toHaveCount(6);
  });

  test('sort by price, low to high', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort by name, Z to A', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('za');
    const names = await loggedInInventory.productNames();
    expect(names).toEqual([...names].sort().reverse());
  });
});
