import { cp, readdir, rename } from 'node:fs/promises'

await rename('dist/index.src.html', 'dist/index.html')
for (const entry of await readdir('dist')) {
  await cp('dist/' + entry, entry, { recursive: true, force: true })
}
