async function safeAction(action, description, page) {
    try {
      await action();
    } catch (error) {
      console.error(`Error: ${description}`);
  
      if (page) {
        await page.screenshot({
          path: `screenshots/${description}-${Date.now()}.png`,
          fullPage: true
        });
      }
  
      throw error;
    }
  }
  
  module.exports = { safeAction };