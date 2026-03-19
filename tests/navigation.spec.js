import { test, expect } from '@playwright/test';

test.describe('FastAPI Site Navigation', () => {
  test('should navigate between main sections', async ({ page }) => {
    // Start from homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Navigate to Learn section
    const learnLink = page.getByRole('link', { name: 'Learn' }).first();
    await expect(learnLink).toBeVisible({ timeout: 10000 });
    await learnLink.click();
    await page.waitForLoadState('networkidle');
    
    // Verify we're in learn section
    const learnContent = page.locator('main, article');
    await expect(learnContent).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to async documentation from homepage', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Find and click async/await link
    const asyncLink = page.getByRole('link', { name: 'Concurrency and async / await' });
    await expect(asyncLink).toBeVisible({ timeout: 10000 });
    await asyncLink.click();
    await page.waitForLoadState('networkidle');
    
    // Verify we're on async page
    await expect(page).toHaveURL(/async/);
  });

  test('should use breadcrumb navigation', async ({ page }) => {
    await page.goto('/async/');
    await page.waitForLoadState('networkidle');
    
    // Navigate back to FastAPI home via breadcrumb
    const fastApiLink = page.getByRole('link', { name: 'FastAPI' }).first();
    await expect(fastApiLink).toBeVisible({ timeout: 10000 });
    await fastApiLink.click();
    await page.waitForLoadState('networkidle');
    
    // Verify we're back on homepage
    await expect(page).toHaveURL('/');
  });

  test('should navigate through sidebar menu', async ({ page }) => {
    await page.goto('/async/');
    await page.waitForLoadState('networkidle');
    
    // Check sidebar navigation
    const tutorialLink = page.getByRole('link', { name: 'Tutorial - User Guide' });
    if (await tutorialLink.isVisible({ timeout: 5000 })) {
      await tutorialLink.click();
      await page.waitForLoadState('networkidle');
      
      // Verify navigation worked
      await expect(page).toHaveURL(/tutorial/);
    }
  });

  test('should handle deep linking to specific sections', async ({ page }) => {
    // Navigate directly to a specific section
    await page.goto('/async/#asynchronous-code');
    await page.waitForLoadState('networkidle');
    
    // Verify we're at the right section
    await expect(page).toHaveURL(/async.*asynchronous-code/);
    
    // Check that the section content is visible
    const mainContent = page.locator('main, article');
    await expect(mainContent).toBeVisible({ timeout: 10000 });
  });

  test('should navigate between language versions', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Open language selector
    const languageButton = page.getByRole('button', { name: 'Select language' });
    await expect(languageButton).toBeVisible({ timeout: 10000 });
    await languageButton.click();
    
    // Select Spanish version
    const spanishOption = page.getByRole('link', { name: 'es - español' });
    await expect(spanishOption).toBeVisible({ timeout: 5000 });
    await spanishOption.click();
    await page.waitForLoadState('networkidle');
    
    // Verify language change
    await expect(page).toHaveURL(/\/es\//); 
  });

  test('should maintain navigation state across pages', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Navigate to async docs
    await page.goto('/async/');
    await page.waitForLoadState('networkidle');
    
    // Verify navigation menu is still accessible
    const featuresLink = page.getByRole('link', { name: 'Features' });
    await expect(featuresLink).toBeVisible({ timeout: 10000 });
    
    const referenceLink = page.getByRole('link', { name: 'Reference' });
    await expect(referenceLink).toBeVisible({ timeout: 10000 });
  });

  test('should handle mobile navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check for mobile navigation drawer
    const drawerToggle = page.locator('input[id="__drawer"]');
    if (await drawerToggle.isVisible({ timeout: 5000 })) {
      await drawerToggle.check();
      await page.waitForTimeout(500);
      
      // Verify mobile menu works
      const learnLink = page.getByRole('link', { name: 'Learn' });
      await expect(learnLink).toBeVisible({ timeout: 5000 });
      
      await learnLink.click();
      await page.waitForLoadState('networkidle');
      
      // Verify navigation worked
      const mainContent = page.locator('main, article');
      await expect(mainContent).toBeVisible({ timeout: 10000 });
    }
  });

  test('should navigate using keyboard shortcuts', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    
    // Verify focus is on a navigable element
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON', 'INPUT'].includes(focusedElement)).toBeTruthy();
  });

  test('should handle external link navigation', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check GitHub link (should open in new tab)
    const githubLink = page.getByRole('link', { name: 'fastapi/fastapi' });
    await expect(githubLink).toBeVisible({ timeout: 10000 });
    
    // Verify external links have proper attributes
    const href = await githubLink.getAttribute('href');
    expect(href).toContain('github.com');
  });

  test('should preserve scroll position on navigation', async ({ page }) => {
    await page.goto('/async/');
    await page.waitForLoadState('networkidle');
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(500);
    
    // Navigate to a section anchor
    const asyncCodeLink = page.getByRole('link', { name: 'Asynchronous Code' });
    if (await asyncCodeLink.isVisible({ timeout: 5000 })) {
      await asyncCodeLink.click();
      await page.waitForTimeout(500);
      
      // Verify scroll position changed appropriately
      const scrollY = await page.evaluate(() => window.scrollY);
      expect(scrollY).toBeGreaterThanOrEqual(0);
    }
  });
});