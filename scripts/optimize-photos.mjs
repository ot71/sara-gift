import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
const dir = new URL('../public/photos/', import.meta.url)
for (const name of await readdir(dir)) {
  if (!/^sara-\d+\.jpeg$/i.test(name)) continue
  await sharp(fileURLToPath(new URL(name, dir)))
    .rotate().resize({width:1600,withoutEnlargement:true}).webp({quality:84})
    .toFile(fileURLToPath(new URL(name.replace(/\.jpeg$/i,'.webp'),dir)))
  console.log('Optimisé :', name)
}
