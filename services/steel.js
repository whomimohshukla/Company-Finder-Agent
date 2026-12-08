import Steel from 'steel-sdk';
import { chromium } from 'playwright';

const client = new Steel({ steelAPIKey: process.env.STEEL_API_KEY });

export async function withSteelPage(fn) {
  const session = await client.sessions.create();
  let browser;
  try {
    browser = await chromium.connectOverCDP(session.websocketUrl);
    const context = browser.contexts()[0];
    const page = context.pages()[0] ?? (await context.newPage());
    return await fn(page);
  } finally {
    if (browser) await browser.close();
    await client.sessions.release(session.id);
  }
}
