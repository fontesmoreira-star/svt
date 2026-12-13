import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/5e/mission-7/reproduction/reproduction-poule.html"
JS="""() => { const out=[]; Object.values(EXPERT).forEach(b=>b.parts.forEach(p=>{ if(p.t==='redac'){ const T=nzT(p.model); p.crit.forEach(c=>{ if(!critHit(c,T)) out.push(p.label.slice(0,40)+' :: '+c.lab); }); const J=nzT("Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films dans le vaisseau en attendant d'arriver sur la planète rouge."); p.crit.forEach(c=>{ if(critHit(c,J)) out.push('JUNK '+c.lab); }); }})); return out; }"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(); await pg.goto(URL); print(await pg.evaluate(JS)); await b.close()
asyncio.run(main())
