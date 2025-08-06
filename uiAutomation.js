const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Step 1: Go to login page
  await page.goto('https://demoqa.com/login');

  // Step 2: Login
  await page.fill('#userName', 'Rajesh Kumar'); // Replace with your username
  await page.fill('#password', 'Demo@123'); // Replace with your password
  await page.click('#login');

  // Step 3: Wait for successful login
  await page.waitForSelector('#userName-value', { timeout: 10000 });
  const loggedInUser = await page.textContent('#userName-value');
  console.log(`✅ Logged in as: ${loggedInUser}`);

  // Step 4: Go to Book Store
  await page.goto('https://demoqa.com/books');

  // Step 5: Search the book
  const searchTerm = 'Learning JavaScript Design Patterns';
  await page.fill('#searchBox', searchTerm);
  await page.waitForTimeout(2000); // Wait for search to update table

  // Step 6: Get Title, Author, Publisher directly from the row
  const rowSelector = 'div.rt-tr-group';
  const row = page.locator(rowSelector).first();

  const title = await row.locator('a').textContent();
  const author = await row.locator('div:nth-child(3)').textContent();
  const publisher = await row.locator('div:nth-child(4)').textContent();

  if (title && title.includes('Learning JavaScript Design Patterns')) {
    console.log(`\n📘 Book Found:`);
    console.log(`Title: ${title}`);
    console.log(`Author: ${author}`);
    console.log(`Publisher: ${publisher}`);

    const data = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`;
    fs.writeFileSync('book_details.txt', data);
    console.log('\n✅ Book details written to book_details.txt');
  } else {
    console.log('❌ Book not found in search results.');
  }

  // Step 7: Log out
  await page.click('#submit'); // Logout button

  console.log('👋 Logged out.');

  await browser.close();
})();
