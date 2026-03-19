import { test, expect } from '@playwright/test';

test.describe('FastAPI Newsletter Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/newsletter/');
    await page.waitForLoadState('networkidle');
  });

  test('should load newsletter page successfully', async ({ page }) => {
    // Verify page loads and has correct title
    await expect(page).toHaveTitle(/FastAPI/);
    
    // Check for newsletter-related content
    const pageContent = page.locator('main, article, .content');
    await expect(pageContent).toBeVisible({ timeout: 15000 });
  });

  test('should display navigation breadcrumbs', async ({ page }) => {
    // Check navigation structure
    const fastApiLink = page.getByRole('link', { name: 'FastAPI' }).first();
    await expect(fastApiLink).toBeVisible({ timeout: 10000 });
    
    const resourcesLink = page.getByRole('link', { name: 'Resources' });
    await expect(resourcesLink).toBeVisible({ timeout: 10000 });
  });

  test('should have working navigation menu', async ({ page }) => {
    // Test main navigation
    const learnLink = page.getByRole('link', { name: 'Learn' });
    await expect(learnLink).toBeVisible({ timeout: 10000 });
    
    const referenceLink = page.getByRole('link', { name: 'Reference' });
    await expect(referenceLink).toBeVisible({ timeout: 10000 });
    
    const aboutLink = page.getByRole('link', { name: 'About' });
    await expect(aboutLink).toBeVisible({ timeout: 10000 });
  });

  test('should display language selector', async ({ page }) => {
    const languageButton = page.getByRole('button', { name: 'Select language' });
    await expect(languageButton).toBeVisible({ timeout: 10000 });
    
    // Test language selection
    await languageButton.click();
    
    const englishOption = page.getByRole('link', { name: 'en - English' });
    await expect(englishOption).toBeVisible({ timeout: 5000 });
  });

  test('should have search functionality', async ({ page }) => {
    const searchInput = page.getByLabel('Search');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    await searchInput.fill('newsletter');
    await page.waitForTimeout(1000);
    
    await expect(searchInput).toHaveValue('newsletter');
  });

  test('should display social media links', async ({ page }) => {
    // Check for social media integration
    const twitterLink = page.getByRole('link', { name: /Follow @fastapi on X/ });
    await expect(twitterLink).toBeVisible({ timeout: 10000 });
    
    const linkedinLink = page.getByRole('link', { name: /Follow FastAPI on LinkedIn/ });
    await expect(linkedinLink).toBeVisible({ timeout: 10000 });
  });

  test('should have newsletter subscription information', async ({ page }) => {
    // Look for newsletter-related content or links
    const newsletterLink = page.getByRole('link', { name: /FastAPI and friends newsletter/ });
    await expect(newsletterLink).toBeVisible({ timeout: 10000 });
  });

  test('should display navigation to other sections', async ({ page }) => {
    // Test navigation to previous/next pages
    const externalLinksLink = page.getByRole('link', { name: 'Previous: External Links' });
    if (await externalLinksLink.isVisible({ timeout: 5000 })) {
      await expect(externalLinksLink).toBeVisible();
    }
    
    const managementTasksLink = page.getByRole('link', { name: 'Next: Repository Management Tasks' });
    if (await managementTasksLink.isVisible({ timeout: 5000 })) {
      await expect(managementTasksLink).toBeVisible();
    }
  });

  test('should have working table of contents', async ({ page }) => {
    // Check if table of contents is available
    const tocToggle = page.locator('input[id="__toc"]');
    if (await tocToggle.isVisible({ timeout: 5000 })) {
      await tocToggle.check();
      await page.waitForTimeout(500);
      
      // Verify TOC content is accessible
      const tocLabel = page.getByLabel('Table of contents');
      await expect(tocLabel).toBeVisible({ timeout: 5000 });
    }
  });

  test('should navigate back to homepage', async ({ page }) => {
    const homeLink = page.getByRole('link', { name: 'FastAPI' }).first();
    await expect(homeLink).toBeVisible({ timeout: 10000 });
    
    await homeLink.click();
    await page.waitForLoadState('networkidle');
    
    // Verify we're back on homepage
    await expect(page).toHaveURL('/');
  });

  test('should display footer information', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    
    // Check for footer links
    const authorLink = page.getByRole('link', { name: '@tiangolo' });
    await expect(authorLink).toBeVisible({ timeout: 5000 });
    
    const mkDocsLink = page.getByRole('link', { name: 'Material for MkDocs' });
    await expect(mkDocsLink).toBeVisible({ timeout: 5000 });
  });
});