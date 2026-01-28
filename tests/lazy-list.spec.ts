import { test, expect } from '@playwright/test';

test('Load and Verify List Items', async ({ page }) => {
  await page.goto('/');

  // Open Timing Challenges tab
  await page.getByRole('tab', { name: /timing challenges/i }).click();

  const loadMoreBtn = page.getByRole('button', { name: /load more items/i });

  for (let i = 0; i < 3; i++) {
    await loadMoreBtn.click();

    // Wait until loading finishes (list grows)
    await expect(page.locator('.list-item')).toHaveCount((i + 1) * 5);
  }

  const items = page.locator('.list-item');
  await expect(items).toHaveCount(15);

  const statuses = await items.locator('.status').allTextContents();

  expect(statuses.some(s => s === 'active')).toBeTruthy();
  expect(statuses.some(s => s === 'pending')).toBeTruthy();
});
