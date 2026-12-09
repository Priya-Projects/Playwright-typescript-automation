import { test } from '../fixtures/test-fixtures';
import { users, PASSWORD } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid user reaches the products page', { tag: '@smoke' }, async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  // Data-driven: one test body, several invalid inputs.
  const invalidLogins = [
    {
      name: 'wrong password',
      username: users.standard.username,
      password: 'wrong_password',
      error: 'Username and password do not match any user in this service',
    },
    { name: 'empty username', username: '', password: PASSWORD, error: 'Username is required' },
    { name: 'empty password', username: users.standard.username, password: '', error: 'Password is required' },
  ];

  for (const data of invalidLogins) {
    test(`invalid login: ${data.name}`, async ({ loginPage }) => {
      await loginPage.loginWith(data.username, data.password);
      await loginPage.expectError(data.error);
    });
  }
});
