import test from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { saraPhotos } from '../src/data/saraPhotos.ts'
import { scenes } from '../src/data/scenes.ts'
test('dimensions déclarées identiques aux photos',async()=>{
  for(const p of saraPhotos){const m=await sharp('public'+p.src).metadata();if(p.width!==undefined||p.height!==undefined){assert.equal(p.width,m.width,p.id);assert.equal(p.height,m.height,p.id)}}
})
test('chapitres uniques sans studio photo',()=>{
  assert.equal(new Set(scenes.map(s=>s.id)).size,scenes.length)
  assert.equal(scenes.filter(s=>s.id==='gallery').length,0)
  assert.equal(scenes.at(-2).id,'final')
  assert.equal(scenes.at(-1).id,'invitation')
  assert.ok(!scenes.some(s=>s.id==='portrait'||s.id==='film'))
})
