import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)));await p.add_init_script("window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9101/mqtt','ws://localhost:9102/mqtt','ws://localhost:9999/mqtt'];");await p.goto('http://localhost:8767/web.html?diag=1');await p.wait_for_timeout(15500);print(await p.evaluate("document.getElementById('diag').textContent"),er);await b.close()
asyncio.run(m())
