import { test, expect } from '@playwright/test';

test.describe('Conditional Login Flow', () => {
  test('Admin login via Flaky Selectors', async ({ page }) => {

    await page.goto('https://www.lambdatest.com/selenium-playground/');

    // frameLocator auto-waits for iframe + DOM
    const frame = page.frameLocator('iframe');

    await frame.getByRole('link', { name: 'Flaky Selectors' }).click();
    await frame.getByRole('button', { name: 'Admin User' }).click();

    await expect(
      frame.getByText(/welcome admin/i)
    ).toBeVisible();
  });
});
