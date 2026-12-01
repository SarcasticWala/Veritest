import { test, expect } from '@playwright/test';

test('app shell renders the nav', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Veritest')).toBeVisible();
});
