import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { access, mkdir } from 'node:fs/promises'
const paths=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].filter(Boolean)
let executablePath
for(const p of paths){try{await access(p);executablePath=p;break}catch{}}
if(!executablePath)throw Error('Définir CHROME_PATH.')
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4174','--strictPort'],{stdio:'ignore'})
let browser
const watchdog=setTimeout(()=>process.exit(2),90000);watchdog.unref()
try {
  for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4174')).ok)break}catch{} await new Promise(r=>setTimeout(r,250))}
  browser=await chromium.launch({executablePath,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:1000,height:720}})
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  await page.goto('http://127.0.0.1:4174/?preview=1&webgl=1',{waitUntil:'domcontentloaded'})
  await page.locator('.magic-art canvas').waitFor({timeout:30000})
  await page.waitForTimeout(2500)
  await mkdir('artifacts',{recursive:true})
  await page.screenshot({path:'artifacts/invitation-webgl.png',timeout:30000})
  if(errors.length)throw Error(errors.join('\n'))
  console.log('Canvas WebGL affiché. Capture enregistrée.')
} finally {await browser?.close();server.kill();clearTimeout(watchdog)}

