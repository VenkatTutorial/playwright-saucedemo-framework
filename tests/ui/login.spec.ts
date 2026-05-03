import { test, expect } from '../../src/fixtures/index';
import users from '../../test-data/users.json';

test.describe('Login Tests - SauceDemo', () => {

  test('@smoke Valid login with standard user', async ({ homePage }) => {
    const title = await homePage.getPageTitle();
    expect(title).toBe('Products');
  });

  test('Invalid login shows error message', async ({ loginPage }) => {
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(
      'Username and password do not match'
    );
  });

  test('Locked user shows error message', async ({ loginPage }) => {
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(
      'Sorry, this user has been locked out'
    );
  });

  test('Empty credentials shows error message', async ({ loginPage }) => {
    await loginPage.login('', '');
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(
      'Username is required'
    );
  });

});