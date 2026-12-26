import test from 'node:test'
import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { saraPhotos } from '../src/data/saraPhotos.ts'
import { wishes } from '../src/data/wishes.ts'
import { compliments } from '../src/data/compliments.ts'
test('photos locales et métadonnées',async()=>{
  assert.equal(new Set(saraPhotos.map(p=>p.id)).size,saraPhotos.length)
  assert.ok(saraPhotos.length>=14)
  for(const p of saraPhotos){assert.ok(p.title&&p.description&&p.compliment&&p.transition&&p.effect&&p.color);await access(new URL('../public'+p.src,import.meta.url))}
})
test('vœux et compliments',()=>{assert.ok(wishes.length>=15);assert.equal(compliments.length,8)})
