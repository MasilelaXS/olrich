import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { runnerImport } from 'vite'

// Render the same React tree into both static entry points for direct visits and search engines.
const {
  module: { default: App },
} = await runnerImport(resolve('src/App.tsx'))
for (const file of ['dist/index.html', 'dist/about/index.html']) {
  const html = await readFile(file, 'utf8')
  const target = '<div id="root"></div>'
  if (!html.includes(target)) throw new Error('Missing React root in ' + file)
  const page = renderToString(createElement(App, { about: html.includes('data-page="about"') }))
  await writeFile(
    file,
    html.replace(target, () => '<div id="root">' + page + '</div>'),
  )
}
