import { useSyncExternalStore } from 'react'

// Static HTML has no query string. Read the browser URL after hydration and on history changes.
function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener)
  window.addEventListener('filterschange', listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener('filterschange', listener)
  }
}
export function useQuery() {
  const query = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => '',
  )
  return new URLSearchParams(query)
}
