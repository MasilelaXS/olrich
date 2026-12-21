import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolve } from 'node:path'
import { runnerImport } from 'vite'
const content = async (file) => (await runnerImport(resolve('src/content/' + file + '.ts'))).module
const { programmes, findProgrammes } = await content('programmes')
const { values, recognition, creed, missionGoals } = await content('academy')
const { enquiry } = await content('contact')

test('The final prospectus lists 14 distinct offerings across two schools', () => {
  assert.equal(new Set(programmes.map((p) => p.name)).size, 14)
  assert.equal(findProgrammes('', 'it').length, 12)
  assert.equal(findProgrammes('', 'business').length, 2)
  const ids = programmes.filter((p) => p.type !== 'certifications').map((p) => p.id)
  assert.equal(ids.length, 12)
  assert.equal(new Set(ids).size, 12)
  for (const p of programmes.filter((p) => p.type === 'certifications')) assert.ok(!('level' in p))
})
test('Search works for names, ID, keywords, no results and school limits', () => {
  assert.equal(findProgrammes('  Python  ', '')[0].id, 'SP-230375')
  assert.equal(findProgrammes('SP 210401', 'business')[0].level, 2)
  assert.equal(findProgrammes('new venture', 'business')[0].type, 'skills')
  assert.equal(findProgrammes('119262', '')[0].name, 'Internet-of-Things Developer')
  assert.deepEqual(findProgrammes('python', 'business'), [])
  assert.deepEqual(findProgrammes('nonexistent', ''), [])
  assert.ok(findProgrammes('networking', 'it').length > 0)
})
test('Enquiry links preserve course names and use the prospectus number', () => {
  for (const p of programmes) {
    const url = new URL(enquiry(p.name))
    assert.equal(url.origin + url.pathname, 'https://wa.me/27132690590')
    assert.ok(url.searchParams.get('text').includes(p.name))
  }
})
test('Institutional content preserves ten values and five recognition names', () => {
  assert.equal(values.map((v) => v.name[0]).join(''), 'OLRICHEAII')
  assert.equal(values.length, 10)
  assert.ok(values.every((v) => v.description && v.commitment))
  assert.equal(creed.length, 7)
  assert.equal(missionGoals.length, 7)
  assert.deepEqual(recognition, [
    'Quality Council for Trades and Occupations (QCTO)',
    'MICT SETA',
    'AgriSETA',
    'International Certification of Digital Literacy (ICDL)',
    'CompTIA – Computing Technology Industry Association',
  ])
})
