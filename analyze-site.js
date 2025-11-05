const { chromium } = require('playwright');
const fs = require('fs');

async function analyzeSite() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  try {
    console.log('Navigating to www.docket.one...');
    await page.goto('https://www.docket.one', { waitUntil: 'networkidle' });
    
    // Wait for page to fully load
    await page.waitForTimeout(3000);
    
    // Take full page screenshot
    console.log('Taking full page screenshot...');
    await page.screenshot({ 
      path: 'homepage-full.png', 
      fullPage: true 
    });
    
    // Take viewport screenshot
    console.log('Taking viewport screenshot...');
    await page.screenshot({ 
      path: 'homepage-viewport.png' 
    });
    
    // Analyze page structure
    console.log('Analyzing page structure...');
    
    // Get page title
    const title = await page.title();
    console.log('Page Title:', title);
    
    // Get navigation elements
    const navElements = await page.$$eval('nav a, header a, .nav a, .navbar a, .menu a', elements => 
      elements.map(el => ({
        text: el.textContent.trim(),
        href: el.href,
        tagName: el.tagName
      }))
    );
    console.log('Navigation Elements:', navElements);
    
    // Get header structure
    const headerInfo = await page.evaluate(() => {
      const header = document.querySelector('header') || document.querySelector('.header') || document.querySelector('nav');
      if (header) {
        return {
          exists: true,
          innerHTML: header.innerHTML.substring(0, 500) + '...',
          classes: header.className
        };
      }
      return { exists: false };
    });
    console.log('Header Info:', headerInfo);
    
    // Get footer structure
    const footerInfo = await page.evaluate(() => {
      const footer = document.querySelector('footer') || document.querySelector('.footer');
      if (footer) {
        return {
          exists: true,
          innerHTML: footer.innerHTML.substring(0, 500) + '...',
          classes: footer.className
        };
      }
      return { exists: false };
    });
    console.log('Footer Info:', footerInfo);
    
    // Get main content areas
    const contentAreas = await page.$$eval('main, .main, .content, section', elements => 
      elements.map(el => ({
        tagName: el.tagName,
        classes: el.className,
        id: el.id,
        textPreview: el.textContent.trim().substring(0, 100) + '...'
      }))
    );
    console.log('Content Areas:', contentAreas);
    
    // Get all links to understand site structure
    const allLinks = await page.$$eval('a[href]', elements => 
      elements.map(el => ({
        text: el.textContent.trim(),
        href: el.href,
        isInternal: el.href.includes('docket.one')
      })).filter(link => link.text && link.text.length > 0)
    );
    
    const internalLinks = allLinks.filter(link => link.isInternal);
    console.log('Internal Links:', internalLinks);
    
    // Save analysis to file
    const analysis = {
      timestamp: new Date().toISOString(),
      url: 'https://www.docket.one',
      title,
      navigation: navElements,
      header: headerInfo,
      footer: footerInfo,
      contentAreas,
      internalLinks: internalLinks.slice(0, 20) // Limit to first 20
    };
    
    fs.writeFileSync('site-analysis.json', JSON.stringify(analysis, null, 2));
    console.log('Analysis saved to site-analysis.json');
    
    // Try to navigate to different pages if they exist
    const pagesToCheck = ['/categories', '/contact', '/about'];
    
    for (const pagePath of pagesToCheck) {
      try {
        console.log(`Checking page: ${pagePath}`);
        await page.goto(`https://www.docket.one${pagePath}`, { waitUntil: 'networkidle', timeout: 10000 });
        await page.screenshot({ 
          path: `page-${pagePath.replace('/', '')}.png`,
          fullPage: true 
        });
        console.log(`Screenshot saved for ${pagePath}`);
      } catch (error) {
        console.log(`Page ${pagePath} not accessible:`, error.message);
      }
    }
    
  } catch (error) {
    console.error('Error analyzing site:', error);
  } finally {
    await browser.close();
  }
}

analyzeSite();