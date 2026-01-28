import { test, expect } from '@playwright/test';

test('Modal Confirmation Flow', async ({ page }) => {
  await page.goto('/');

  // Open Responsive tab (role-based, stable)
  await page.getByRole('tab', { name: /responsive/i }).click();

  // Open first modal
  await page.getByRole('button', { name: /open modal/i }).click();

  const parentModal = page.locator('.modal').first();
  await expect(parentModal).toBeVisible();

  // Open nested modal
  await parentModal.getByRole('button', { name: /show details/i }).click();

  const nestedModal = page.locator('.modal').nth(1);
  await expect(nestedModal).toBeVisible();

  // Confirm action in nested modal
  await nestedModal.getByRole('button', { name: /confirm/i }).click();

  // Verify both modals are closed
  await expect(page.locator('.modal')).toHaveCount(0);

  // Verify result
  await expect(page.getByText(/confirmed/i)).toBeVisible();
});
