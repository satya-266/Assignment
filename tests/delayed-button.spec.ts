import { test, expect } from '@playwright/test';

test('Delayed Button Flow', async ({ page }) => {
  await page.goto('/');

  // Click Timing Challenges tab
  await page.getByRole('tab', { name: /timing challenges/i }).click();

  // Start process
  await page.getByRole('button', { name: /start process/i }).click();

  // Wait for confirm button to be enabled (not just visible)
  const confirm = page.getByRole('button', { name: /confirm action/i });
  await expect(confirm).toBeEnabled();

  // Confirm action
  await confirm.click();

  // Verify success message
  await expect(page.getByText(/success/i)).toBeVisible();
});
