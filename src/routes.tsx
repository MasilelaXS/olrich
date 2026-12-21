import type { RouteObject } from 'react-router'
import App from './App'
import { pages, missing } from './content/site'

export const siteRoutes: RouteObject[] = [
  ...pages.flatMap((page) =>
    [page.path, page.path + 'index.html'].map((path) => ({
      path,
      caseSensitive: true,
      element: <App page={page} />,
    })),
  ),
  { path: '*', element: <App page={missing} /> },
]
