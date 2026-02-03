import { test, expect } from '@playwright/test';

test('Complete E-Commerce purchase flow', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // 1. Open product details
  await page.locator('text=iPhone 15').click();

  // 2. Add to cart (NOW button exists)
  await page.click('[data-testid="add-to-cart"]');

  // 3. Go to cart
  await page.click('[data-testid="go-to-cart"]');

 await expect(
  page.getByRole('heading', { name: 'Cart' })
).toBeVisible();

  // 4. Checkout
  await page.click('[data-testid="proceed-to-checkout"]');

  // 5. Fill form
  await page.fill('[data-testid="name"]', 'Test User');
  await page.fill('[data-testid="email"]', 'test@example.com');
  await page.fill('[data-testid="address"]', 'Bangalore');

  // 6. Place order
  await page.click('[data-testid="place-order"]');

  // 7. Verify success
  await expect(page.locator('[data-testid="order-success"]')).toBeVisible();
});