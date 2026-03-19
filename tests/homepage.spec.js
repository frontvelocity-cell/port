import { test, expect } from '@playwright/test';

test.describe('FastAPI Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load homepage successfully', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/FastAPI/);
    
    // Verify main heading is visible
    const mainHeading = page.locator('h1').first();
    await expect(mainHeading).toBeVisible({ timeout: 15000 });
  });

  test('should display navigation menu', async ({ page }) => {
    // Check main navigation links
    const featuresLink = page.getByRole('link', { name: 'Features' });
    await expect(featuresLink).toBeVisible({ timeout: 10000 });
    
    const learnLink = page.getByRole('link', { name: 'Learn' });
    await expect(learnLink).toBeVisible({ timeout: 10000 });
    
    const referenceLink = page.getByRole('link', { name: 'Reference' });
    await expect(referenceLink).toBeVisible({ timeout: 10000 });
  });

  test('should have working language selector', async ({ page }) => {
    // Find and click language selector button
    const languageButton = page.getByRole('button', { name: 'Select language' });
    await expect(languageButton).toBeVisible({ timeout: 10000 });
    
    await languageButton.click();
    
    // Verify language options are visible
    const englishOption = page.getByRole('link', { name: 'en - English' });
    await expect(englishOption).toBeVisible({ timeout: 5000 });
    
    const spanishOption = page.getByRole('link', { name: 'es - español' });
    await expect(spanishOption).toBeVisible({ timeout: 5000 });
  });

  test('should display GitHub repository link', async ({ page }) => {
    const githubLink = page.getByRole('link', { name: 'fastapi/fastapi' });
    await expect(githubLink).toBeVisible({ timeout: 10000 });
    await expect(githubLink).toHaveAttribute('href', /github\.com/);
  });

  test('should have working search functionality', async ({ page }) => {
    // Look for search input
    const searchInput = page.getByLabel('Search');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Type in search box
    await searchInput.fill('async');
    await page.waitForTimeout(1000);
    
    // Verify search input has value
    await expect(searchInput).toHaveValue('async');
  });

  test('should display sponsor links', async ({ page }) => {
    // Check for sponsor links
    const sponsorLinks = page.getByRole('link', { name: 'sponsor' });
    await expect(sponsorLinks.first()).toBeVisible({ timeout: 10000 });
    
    // Verify multiple sponsor links exist
    const sponsorCount = await sponsorLinks.count();
    expect(sponsorCount).toBeGreaterThan(0);
  });

  test('should have back to top button', async ({ page }) => {
    // Scroll down to make back to top button relevant
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(500);
    
    const backToTopButton = page.getByRole('button', { name: 'Back to top' });
    await expect(backToTopButton).toBeVisible({ timeout: 5000 });
  });

  test('should display social media links', async ({ page }) => {
    // Check for Twitter/X link
    const twitterLink = page.getByRole('link', { name: /Follow @fastapi on X/ });
    await expect(twitterLink).toBeVisible({ timeout: 10000 });
    
    // Check for LinkedIn link
    const linkedinLink = page.getByRole('link', { name: /Follow FastAPI on LinkedIn/ });
    await expect(linkedinLink).toBeVisible({ timeout: 10000 });
  });

  test('should have newsletter subscription link', async ({ page }) => {
    const newsletterLink = page.getByRole('link', { name: /Subscribe to the FastAPI and friends newsletter/ });
    await expect(newsletterLink).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to tutorial section', async ({ page }) => {
    const tutorialLink = page.getByRole('link', { name: 'Tutorial - User Guide' }).first();
    await expect(tutorialLink).toBeVisible({ timeout: 10000 });
    
    await tutorialLink.click();
    await page.waitForLoadState('networkidle');
    
    // Verify navigation worked
    await expect(page).toHaveURL(/tutorial/);
  });
});

test.describe('FastAPI Homepage Mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } });
  
  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check if mobile navigation works
    const drawerToggle = page.locator('input[id="__drawer"]');
    if (await drawerToggle.isVisible()) {
      await drawerToggle.check();
      await page.waitForTimeout(500);
      
      // Verify navigation menu is accessible
      const learnLink = page.getByRole('link', { name: 'Learn' });
      await expect(learnLink).toBeVisible({ timeout: 5000 });
    }
  });
});