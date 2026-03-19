# FastAPI Documentation Automation Tests

This project contains Playwright automation tests for the FastAPI documentation website (https://fastapi.tiangolo.com).

## Overview

The test suite covers:
- Homepage functionality and navigation
- Newsletter page features
- Async documentation sections
- Cross-page navigation flows
- Mobile responsiveness
- Search functionality
- Language selection

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone this repository
2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests with UI mode
```bash
npm run test:ui
```

### Debug tests
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests on specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Structure

### Test Files

- `tests/homepage.spec.js` - Tests for FastAPI homepage functionality
- `tests/newsletter.spec.js` - Tests for newsletter page
- `tests/async-documentation.spec.js` - Tests for async documentation pages
- `tests/navigation.spec.js` - Tests for site navigation and cross-page flows

### Test Coverage

#### Homepage Tests
- Page loading and title verification
- Navigation menu functionality
- Language selector operation
- Search functionality
- Social media links
- Sponsor links display
- Mobile responsiveness

#### Newsletter Page Tests
- Page content verification
- Navigation breadcrumbs
- Social media integration
- Newsletter subscription links
- Table of contents functionality

#### Async Documentation Tests
- Documentation section loading
- Code examples display
- Table of contents navigation
- Section-to-section navigation
- Technical details accessibility
- External links verification
- Mobile responsive design

#### Navigation Tests
- Cross-page navigation
- Breadcrumb functionality
- Sidebar navigation
- Deep linking to sections
- Language switching
- Mobile navigation
- Keyboard navigation

## Best Practices Implemented

### Element Visibility Checks
- All interactive elements are verified for visibility before interaction
- Proper timeout handling for dynamic content
- Wait strategies for page loads and network requests

### Increased Timeouts
- Extended timeouts for slow-loading elements
- Network idle waiting for complete page loads
- Configurable timeout values in playwright.config.js

### Robust Selectors
- Semantic selectors using roles and labels
- Fallback selectors for different page states
- Accessible selector strategies

### Wait Strategies
- `waitForLoadState('networkidle')` for complete page loads
- `waitForTimeout()` for UI state changes
- Element-specific waits with proper timeout values

## Configuration

The `playwright.config.js` file includes:
- Multi-browser testing (Chromium, Firefox, WebKit)
- Mobile device testing
- Screenshot and video recording on failures
- Trace collection for debugging
- Extended timeout configurations

## Reporting

After running tests, view the HTML report:
```bash
npm run report
```

The report includes:
- Test execution results
- Screenshots of failures
- Videos of failed test runs
- Execution traces for debugging

## Troubleshooting

### Common Issues

1. **Timeouts**: If tests are timing out, increase timeout values in the config
2. **Element not found**: Verify selectors match current page structure
3. **Network issues**: Ensure stable internet connection for external site testing

### Debug Mode

Use debug mode to step through tests:
```bash
npm run test:debug
```

### Trace Viewer

View execution traces for failed tests:
```bash
npx playwright show-trace trace.zip
```

## Contributing

1. Follow the existing test structure
2. Add appropriate waits and timeout handling
3. Use semantic selectors where possible
4. Include both positive and negative test cases
5. Ensure tests work across all configured browsers

## Environment Variables

Optional environment variables:
- `CI=true` - Enables CI-specific settings (retries, workers)
- `HEADED=true` - Run tests in headed mode

## Continuous Integration

The test suite is configured for CI environments with:
- Automatic retries on failure
- Parallel test execution
- Artifact collection (screenshots, videos, traces)
- Multiple browser testing

## License

This project is intended for educational and testing purposes.