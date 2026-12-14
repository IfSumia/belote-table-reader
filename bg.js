browser.browserAction.onClicked.addListener(async t=>{const r=await browser.tabs.executeScript(t.id,{file:"scrape.js"});await navigator.clipboard.writeText(r[0]);});
