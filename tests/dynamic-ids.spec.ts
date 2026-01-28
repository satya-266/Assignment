import { test, expect } from '@playwright/test';

test('Dynamic ID Handling', async ({ page }) => {
  await page.goto('/');

  // Open Flaky Selectors tab
  await page.getByRole('tab', { name: /flaky selectors/i }).click();

  // Regenerate IDs
  await page.getByRole('button', { name: /regenerate all ids/i }).click();

  // Select Beta without using IDs
  await page.getByRole('option', { name: 'Beta' }).click();

  // Verify selection
  await expect(page.getByText(/selected:\s*beta/i)).toBeVisible();
});
