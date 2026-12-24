import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolve } from 'node:path'
import { runnerImport } from 'vite'
import {
  matchRoutes,
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
const content = async (file) => (await runnerImport(resolve('src/content/' + file + '.ts'))).module
const { programmes, findProgrammes } = await content('programmes')
const { values, recognition, creed, missionGoals, history, about, vision, philosophy, valuesIntroduction, closingStatements } = await content('academy')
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

const { pages, pathFor, contactPath, schoolPath, photo, basePath } = await content('site')
const { email, message } = await content('contact')
const { topics } = await content('faq')
const { siteRoutes } = (await runnerImport(resolve('src/routes.tsx'))).module
const pageFor = (path) => matchRoutes(siteRoutes, path || '/').at(-1).route.element.props.page
const withBase = (path) => (basePath === '/' ? path : basePath + path)
const publicAsset = (url) => 'public' + (basePath === '/' ? url : url.slice(basePath.length))

test('Every published route resolves directly and has a distinct path and title', async () => {
  const { access } = await import('node:fs/promises')
  assert.equal(basePath, '/olrich_web')
  assert.equal(new Set(pages.map((p) => p.path)).size, 26)
  assert.equal(new Set(pages.map((p) => p.title)).size, pages.length)
  for (const page of pages) {
    assert.equal(pageFor(page.path).path, page.path)
    assert.equal(pageFor(page.path + 'index.html').path, page.path)
    assert.equal(pageFor(page.path.slice(0, -1)).path, page.path)
    assert.ok(page.description)
    if (page.kind === 'school') {
      assert.ok(!programmes.some(p => p.image === page.image))
    }
    if (page.image) await access(publicAsset(photo(page.image)))
  }
  for (const name of ['valley', 'valley-small', 'tutoring']) await access(publicAsset(photo(name)))
  for (const p of programmes) {
    assert.equal(pageFor(pathFor(p)).course.slug, p.slug)
    assert.equal(pageFor(schoolPath(p.school)).school, p.school)
  }
  assert.equal(pageFor('/unknown/').kind, 'missing')
  assert.equal(pageFor('/about/fakeindex.html').kind, 'missing')
})
test('The selected programme and question survive both draft hand-offs', () => {
  for (const p of programmes) {
    const url = new URL(contactPath(p), 'https://example.org')
    assert.equal(url.searchParams.get('programme'), p.slug)
    assert.equal(url.hash, '#enquire')
    for (const { question: topic, label } of topics) {
      assert.ok(label && topic)
      const mail = new URL(email(p.name, topic))
      assert.equal(mail.protocol, 'mailto:')
      assert.equal(mail.pathname, 'info@olrichacademy.co.za')
      assert.ok(mail.searchParams.get('subject').includes(p.name))
      const draft = message(p.name, topic)
      assert.ok(draft.includes(p.name) && draft.includes(topic))
      assert.equal(mail.searchParams.get('body'), draft)
      assert.equal(new URL(enquiry(p.name, topic)).searchParams.get('text'), draft)
    }
  }
})
test('The catalogue is ordered by level within each study type', () => {
  for (const type of ['qualifications', 'skills']) {
    const values = programmes.filter((p) => p.type === type).map((p) => p.level)
    assert.deepEqual(
      values,
      values.toSorted((a, b) => a - b),
    )
  }
})

test('Every route renders content, metadata and accessible Lucide icons without JavaScript', async () => {
  const { query, dataRoutes } = createStaticHandler(siteRoutes, { basename: basePath })
  for (const { path, title } of [...pages, { path: '/404.html', title: 'Page not found' }]) {
    const context = await query(new Request('https://www.olrichacademy.co.za' + withBase(path)))
    assert.ok(!(context instanceof Response))
    assert.equal(context.errors, null)
    const router = createStaticRouter(dataRoutes, context)
    const html = renderToString(
      createElement(StaticRouterProvider, { router, context, hydrate: false }),
    )
    assert.equal(html.match(/<h1\b/g)?.length, 1, path)
    assert.ok(html.includes('<title>' + title + ' | Olrich Academy</title>'), path)
    assert.match(
      html,
      /<svg[^>]+aria-hidden="true"[^>]+class="lucide|<svg[^>]+class="lucide[^>]+aria-hidden="true"/,
    )
    assert.doesNotMatch(html, /class="particle-field"/, path)
    for (const url of ['/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/', '/accessibility/']) {
      assert.ok(html.includes(`href="${withBase(url)}"`), path)
    }
    for (const level of [2,3,4,5]) {
      assert.ok(html.includes(`href="${withBase(`/programmes/?level=${level}`)}"`))
    }
    if (path === '/') {
      const hero = html.match(/<section[^>]*aria-roledescription="carousel".*?<\/section>/s)?.[0]
      assert.ok(hero)
      const panels = hero.split('aria-roledescription="slide"').slice(1)
      assert.equal(panels.length, 3)
      assert.doesNotMatch(panels[0], /^[^>]*\binert\b/)
      assert.match(panels[0], /<h1[^>]*>Your future/)
      assert.ok(panels[0].includes(`href="${withBase('/programmes/')}"`))
      for (const [index, school] of ['it', 'business'].entries()) {
        assert.match(panels[index + 1], /^[^>]*\binert\b/)
        assert.ok(panels[index + 1].includes(`href="${withBase(schoolPath(school))}"`))
      }
      assert.ok(html.includes(`src="${withBase('/assets/images/classroom-1200.webp')}"`))
      assert.equal(hero.match(/aria-current="true"/g)?.length, 1)
      assert.match(hero, /aria-label="Previous slide"/)
      assert.match(hero, /aria-label="Next slide"/)
      assert.match(hero, /aria-label="Pause slideshow"/)
    } else {
      assert.equal(html.match(/class="mast-photo"/g)?.length, 1, path)
    }
    if (path === '/programmes/') {
      assert.equal(html.match(/class="course-link"/g)?.length, programmes.length)
      assert.equal(html.match(/aria-label="Compare /g)?.length, programmes.length)
    }
    if (path === '/admissions/') {
      assert.equal(new Set(topics.map(({ id }) => id)).size, topics.length)
      for (const { id } of topics) {
        assert.ok(html.includes(`href="${withBase(`/contact/?topic=${id}#enquire`)}"`))
      }
    }
    if (path === '/contact/') {
      for (const { label, question } of topics) {
        assert.ok(html.replaceAll(' selected=""', '').includes('value="' + question + '">' + label + '</option>'))
      }
    }
    if (path === '/about/') {
      const timeline = html.match(/<div class="dates [^"]*">(.*?)<\/div><\/div>/s)?.[1]
      assert.ok(timeline, 'About retains both distinct historical milestones')
      assert.deepEqual([...timeline.matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]), ['2005', '2014'])
      for (const { description } of history) assert.ok(timeline.includes(description.replaceAll("'", '&#x27;')))
      for (const paragraph of [...about, vision, philosophy, ...valuesIntroduction, ...closingStatements]) {
        assert.ok(html.includes(paragraph.replaceAll("'", '&#x27;')), paragraph)
      }
      for (const i of values.keys()) {
        assert.ok(html.includes('aria-controls="value-description-' + i + '"'))
        assert.ok(html.includes('id="value-description-' + i + '"'))
      }
      const dots = html.match(
        /<div role="group" aria-label="Choose a value on the emblem">(.*?)<\/div>/s,
      )?.[1]
      assert.ok(dots)
      assert.match(html, /aria-label="Pause values"/)
      assert.equal(dots.match(/<button/g)?.length, 10)
      assert.equal(dots.match(/aria-pressed="true"/g)?.length, 1)
      assert.deepEqual(
        [...dots.matchAll(/aria-label="([^"]+)"/g)].map((match) => match[1]),
        values.map(({ name }, i) => i + 1 + '. ' + name),
      )
      assert.equal(html.match(/<article class="value"/g)?.length, 10)
    }
    if (path === '/404.html') assert.ok(html.includes('content="noindex"'))
    else
      assert.ok(
        html.includes('rel="canonical" href="https://www.olrichacademy.co.za' + path + '"'),
        path,
      )
    assert.ok(!html.includes('Get started'))
  }
})

test('The site keeps the approved Olrich typefaces and serves their local files', async () => {
  const { readFile, access } = await import('node:fs/promises')
  const theme = await readFile('src/styles.css', 'utf8')
  const fonts = await readFile('src/index.css', 'utf8')
  assert.match(theme, /--font-display:\s*'Bebas Neue',\s*sans-serif;/)
  assert.match(theme, /--font-sans:\s*Montserrat,\s*sans-serif;/)
  for (const face of ['BebasNeue_400Regular', 'Montserrat_400Regular', 'Montserrat_700Bold']) {
    const url = '/assets/fonts/' + face + '.woff2'
    assert.ok(fonts.includes(url))
    await access('public' + url)
  }
})
