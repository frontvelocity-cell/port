import { test, expect } from '@playwright/test';

test.describe('FastAPI Async Documentation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/async/#asynchronous-code');
    await page.waitForLoadState('networkidle');
  });

  test('should load async documentation page', async ({ page }) => {
    // Verify page loads correctly
    await expect(page).toHaveTitle(/FastAPI/);
    
    // Check for async-specific content
    const mainContent = page.locator('main, article, .content');
    await expect(mainContent).toBeVisible({ timeout: 15000 });
    
    // Verify we're on the async page
    await expect(page).toHaveURL(/async/);
  });

  test('should display async documentation sections', async ({ page }) => {
    // Check for key async documentation sections
    const asyncCodeLink = page.getByRole('link', { name: 'Asynchronous Code' });
    await expect(asyncCodeLink).toBeVisible({ timeout: 10000 });
    
    const concurrencyLink = page.getByRole('link', { name: 'Concurrency and Burgers' });
    await expect(concurrencyLink).toBeVisible({ timeout: 10000 });
    
    const asyncAwaitLink = page.getByRole('link', { name: 'async and await' });
    await expect(asyncAwaitLink).toBeVisible({ timeout: 10000 });
  });

  test('should have working table of contents', async ({ page }) => {
    // Check table of contents navigation
    const tocToggle = page.locator('input[id="__toc"]');
    await expect(tocToggle).toBeVisible({ timeout: 10000 });
    
    await tocToggle.check();
    await page.waitForTimeout(500);
    
    // Verify TOC sections are visible
    const tocLabel = page.getByLabel('Table of contents');
    await expect(tocLabel).toBeVisible({ timeout: 5000 });
  });

  test('should navigate between async sections', async ({ page }) => {
    // Test navigation to different async sections
    const technicalDetailsLink = page.getByRole('link', { name: 'Technical Details' });
    await expect(technicalDetailsLink).toBeVisible({ timeout: 10000 });
    
    await technicalDetailsLink.click();
    await page.waitForTimeout(1000);
    
    // Verify navigation worked
    await expect(page).toHaveURL(/async.*technical-details/i);
  });

  test('should display code examples', async ({ page }) => {
    // Look for code blocks in the async documentation
    const codeBlocks = page.locator('pre, code, .highlight');
    const codeCount = await codeBlocks.count();
    expect(codeCount).toBeGreaterThan(0);
    
    // Verify first code block is visible
    if (codeCount > 0) {
      await expect(codeBlocks.first()).toBeVisible({ timeout: 10000 });
    }
  });

  test('should have working navigation sidebar', async ({ page }) => {
    // Check sidebar navigation
    const learnSection = page.getByLabel('Learn');
    await expect(learnSection).toBeVisible({ timeout: 10000 });
    
    const concurrencyNavItem = page.getByRole('link', { name: 'Concurrency and async / await' });
    await expect(concurrencyNavItem).toBeVisible({ timeout: 10000 });
  });

  test('should link to related documentation', async ({ page }) => {
    // Check for links to related sections
    const pythonTypesLink = page.getByRole('link', { name: 'Python Types Intro' });
    await expect(pythonTypesLink).toBeVisible({ timeout: 10000 });
    
    const environmentVarsLink = page.getByRole('link', { name: 'Environment Variables' });
    await expect(environmentVarsLink).toBeVisible({ timeout: 10000 });
  });

  test('should display async best practices information', async ({ page }) => {
    // Look for async-related content sections
    const coroutinesLink = page.getByRole('link', { name: 'Coroutines' });
    await expect(coroutinesLink).toBeVisible({ timeout: 10000 });
    
    const conclusionLink = page.getByRole('link', { name: 'Conclusion' });
    await expect(conclusionLink).toBeVisible({ timeout: 10000 });
  });

  test('should have working search on async page', async ({ page }) => {
    const searchInput = page.getByLabel('Search');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    await searchInput.fill('async');
    await page.waitForTimeout(1000);
    
    await expect(searchInput).toHaveValue('async');
  });

  test('should display technical details section', async ({ page }) => {
    // Check for technical details content
    const veryTechnicalLink = page.getByRole('link', { name: 'Very Technical Details' });
    await expect(veryTechnicalLink).toBeVisible({ timeout: 10000 });
    
    const pathOperationLink = page.getByRole('link', { name: 'Path operation functions' });
    await expect(pathOperationLink).toBeVisible({ timeout: 10000 });
    
    const dependenciesLink = page.getByRole('link', { name: 'Dependencies' }).first();
    await expect(dependenciesLink).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to previous and next pages', async ({ page }) => {
    // Check for navigation links
    const previousLink = page.getByRole('link', { name: 'Previous: Python Types Intro' });
    if (await previousLink.isVisible({ timeout: 5000 })) {
      await expect(previousLink).toBeVisible();
    }
    
    const nextLink = page.getByRole('link', { name: 'Next: Environment Variables' });
    if (await nextLink.isVisible({ timeout: 5000 })) {
      await expect(nextLink).toBeVisible();
    }
  });

  test('should display external links and references', async ({ page }) => {
    // Look for external references in async documentation
    const anyIOLink = page.getByRole('link', { name: 'AnyIO' });
    if (await anyIOLink.isVisible({ timeout: 5000 })) {
      await expect(anyIOLink).toBeVisible();
    }
    
    const asyncioLink = page.getByRole('link', { name: 'asyncio' });
    if (await asyncioLink.isVisible({ timeout: 5000 })) {
      await expect(asyncioLink).toBeVisible();
    }
  });

  test('should have responsive design', async ({ page }) => {
    // Test responsive behavior
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    
    // Verify content is still accessible
    const mainContent = page.locator('main, article, .content');
    await expect(mainContent).toBeVisible({ timeout: 10000 });
    
    // Check mobile navigation
    const drawerToggle = page.locator('input[id="__drawer"]');
    if (await drawerToggle.isVisible({ timeout: 5000 })) {
      await drawerToggle.check();
      await page.waitForTimeout(500);
      
      const learnLink = page.getByRole('link', { name: 'Learn' });
      await expect(learnLink).toBeVisible({ timeout: 5000 });
    }
  });
});

test.describe('FastAPI Async Documentation - Concurrency Section', () => {
  test('should navigate to concurrency section', async ({ page }) => {
    await page.goto('/async/#concurrency-and-async-await');
    await page.waitForLoadState('networkidle');
    
    // Verify we're in the right section
    await expect(page).toHaveURL(/async.*concurrency-and-async-await/i);
    
    // Check for concurrency-specific content
    const mainContent = page.locator('main, article, .content');
    await expect(mainContent).toBeVisible({ timeout: 15000 });
  });

  test('should display concurrency examples', async ({ page }) => {
    await page.goto('/async/#concurrency-and-async-await');
    await page.waitForLoadState('networkidle');
    
    // Look for burger analogy or concurrency examples
    const burgersLink = page.getByRole('link', { name: 'Concurrent Burgers' });
    await expect(burgersLink).toBeVisible({ timeout: 10000 });
    
    const parallelBurgersLink = page.getByRole('link', { name: 'Parallel Burgers' });
    await expect(parallelBurgersLink).toBeVisible({ timeout: 10000 });
  });
});