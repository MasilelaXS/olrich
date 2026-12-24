import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { runnerImport } from 'vite'

const load = async (file) => (await runnerImport(resolve('src/' + file))).module
const { siteRoutes } = await load('routes.tsx')
const { pages, missing, basePath } = await load('content/site.ts')
const { query, dataRoutes } = createStaticHandler(siteRoutes, { basename: basePath })
const { contact } = await load('content/contact.ts')
const template = await readFile('dist/index.html', 'utf8')
const target = '<div id="root"></div>'
if (!template.includes(target)) throw new Error('Missing root')
for (const page of [...pages, missing]) {
  const file = 'dist' + page.path + (page === missing ? '' : 'index.html')
  const path = basePath === '/' ? page.path : basePath + page.path
  const context = await query(new Request(contact.website + path))
  if (context instanceof Response) throw new Error('Unexpected response for ' + page.path)
  const router = createStaticRouter(dataRoutes, context)
  const markup = renderToString(
    createElement(StaticRouterProvider, { router, context, hydrate: false }),
  )
  // React hoists metadata in the browser. Put the same tags in the static document head.
  const head = []
  const body = markup.replace(
    /<title>.*?<\/title>|<meta [^>]+>|<link rel="canonical" [^>]+>/g,
    (tag) => {
      head.push(tag)
      return ''
    },
  )
  if (!head.some((tag) => tag.startsWith('<title>')))
    throw new Error('Missing title for ' + page.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(
    file,
    template
      .replace('</head>', () => head.join('\n') + '</head>')
      .replace(target, () => '<div id="root">' + body + '</div>'),
  )
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map((page) => '<url><loc>' + contact.website + page.path + '</loc></url>').join('\n') +
    '</urlset>',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + contact.website + '/sitemap.xml\n',
)
