import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { navItems, navAliases } from '../src/data/siteNavigationData.js'
import { createInstagramFeed } from '../server/instagram.js'

const paths = new Set(['/'])
function walk(nodes) {
  for (const node of nodes) {
    paths.add(node.href)
    walk(node.groups || node.items || [])
  }
}
walk(navItems)

test('all navigation targets have a dedicated page on disk', () => {
  for (const route of paths) {
    if (['/', '/uk-ppc/', '/privacy-policy/', '/terms-and-conditions/'].includes(route)) continue
    const folder = 'src/pages/catalog' + route
    assert.equal(fs.readdirSync(folder).filter(f => f.endsWith('.jsx')).length, 1, route)
  }
  for (const canonical of Object.values(navAliases)) assert.ok(paths.has(canonical), canonical)
})

test('downloaded photographs exist and have attribution', () => {
  const photos = JSON.parse(fs.readFileSync('src/data/photographs.json', 'utf8'))
  for (const photo of Object.values(photos)) {
    assert.ok(photo.license && photo.source && photo.artist)
    assert.equal(fs.readFileSync('public' + photo.src).readUInt16BE(0), 0xffd8)
  }
})

test('an unconfigured Instagram feed returns its disconnected state', async () => {
  const feed = createInstagramFeed({})
  assert.deepEqual(await feed(), { connected: false, reels: [] })
})
