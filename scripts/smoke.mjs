import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { access, mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const paths=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].filter(Boolean)
let executablePath
for(const p of paths){try{await access(p);executablePath=p;break}catch{}}
if(!executablePath)throw Error('Définir CHROME_PATH.')
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4187','--strictPort'],{stdio:'ignore'})
let browser
try{
  for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4187')).ok)break}catch{}await new Promise(r=>setTimeout(r,250))}
  browser=await chromium.launch({executablePath,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  await mkdir('artifacts',{recursive:true})
  const errors=[]
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
    const page=await browser.newPage({viewport,reducedMotion:'reduce'})
    page.on('pageerror',e=>errors.push(e.message))
    await page.clock.install({time:new Date('2027-01-01T00:00:00Z')})
    await page.clock.pauseAt(new Date('2027-01-01T00:00:01Z'))
    await page.addInitScript(()=>{
      const play=HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play=function(...args){window.testPlayingAudio=this;return play.apply(this,args)}
    })
    const flush=()=>new Promise(resolve=>setTimeout(resolve,150))
    const advance=async ms=>{await page.clock.runFor(ms);await flush()}
    await page.goto('http://127.0.0.1:4187/')
    assert.equal(await page.getByRole('button',{name:'Chapitres',exact:true}).count(),0)
    await page.getByRole('button',{name:'Découvrir ma surprise ✨'}).click({force:true})
    await page.getByRole('heading',{name:'Le temps des surprises'}).waitFor()
    assert.equal(await page.evaluate(()=>!!window.testPlayingAudio),false)
    await page.getByRole('button',{name:'Mettre le film en pause'}).click({force:true})
    await flush()
    await advance(12000)
    await page.getByRole('heading',{name:'Le temps des surprises'}).waitFor()
    await page.getByRole('button',{name:'Reprendre le film'}).click({force:true})
    await flush()
    await advance(7500)
    await advance(1500)
    await page.getByRole('heading',{name:'Bonne année, Sara !'}).waitFor()
    await advance(7500)
    await page.getByRole('heading',{name:'Une fleur de douceur'}).waitFor()
    await advance(4500)
    assert.match(await page.locator('.petal-progress').innerText(),/3 \/ 8/)
    assert.equal(await page.locator('.petal-target button').count(),0)
    await advance(13000)
    await page.getByRole('heading',{name:'Le ciel des vœux'}).waitFor()
    await advance(47500)
    await page.getByRole('heading',{name:'Un cœur de lumière'}).waitFor()
    await advance(9500)
    await page.getByRole('heading',{name:'Un cadeau pour toi'}).waitFor()
    await advance(10500)
    await page.getByRole('heading',{name:'Une lettre pour Sara'}).waitFor()
    await advance(72000)
    await page.getByRole('heading',{name:'Pour toi, Sara… 🤍',exact:true}).waitFor()
    assert.equal(await page.locator('.credits-controls').count(),0)
    assert.equal(await page.locator('.credits-film-caption button').count(),0)
    await new Promise(resolve=>setTimeout(resolve,1200))
    assert.ok(await page.evaluate(()=>window.testPlayingAudio?.currentTime>.1))
    assert.match(await page.evaluate(()=>window.testPlayingAudio.src),/\/audio\/bent-nass\.m4a$/)
    await page.getByRole('button',{name:'Mettre le film en pause'}).click({force:true})
    assert.ok(await page.evaluate(()=>window.testPlayingAudio.paused))
    await page.getByRole('button',{name:'Reprendre le film'}).click({force:true})
    await page.screenshot({path:'artifacts/film-auto-'+viewport.width+'.png',fullPage:true})
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.close()
  }
  const end=await browser.newPage({reducedMotion:'reduce'})
  end.on('pageerror',e=>errors.push(e.message))
  await end.clock.install({time:new Date('2027-01-01T00:00:00Z')})
  await end.clock.pauseAt(new Date('2027-01-01T00:00:01Z'))
  await end.addInitScript(()=>localStorage.setItem('sara-wow-preview',JSON.stringify({
    credits:[],final:['Pour toi, Sara… 🤍','Bonne année, Sara… ✨','À toi.'],finalClosing:[],finalSignature:'Avec douceur.'
  })))
  await end.goto('http://127.0.0.1:4187/?preview=1&scene=final')
  await end.getByRole('heading',{name:'Pour toi, Sara… 🤍',exact:true}).waitFor()
  await new Promise(resolve=>setTimeout(resolve,150))
  await end.clock.runFor(92000)
  await new Promise(resolve=>setTimeout(resolve,150))
  await end.getByRole('heading',{name:'Encore une fois, bonne année Sara ✨'}).waitFor()
  await end.getByRole('button',{name:'RECOMMENCER CETTE MAGIE'}).click({force:true})
  await end.getByRole('heading',{name:'SARA',exact:true}).waitFor()
  await end.close()
  assert.deepEqual(errors,[])
  console.log('Film automatique, pause, musique et invitation vérifiés sur ordinateur et mobile.')
}finally{await browser?.close();server.kill()}
