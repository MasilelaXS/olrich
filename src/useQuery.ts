import { useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router'

const subscribe = () => () => {}
const hydrated = () => true
const prerendering = () => false
const empty = new URLSearchParams()

// The static HTML has no search string. Hydrate that snapshot before reading a shared URL.
export function useQuery() {
  const [params, setParams] = useSearchParams()
  const ready = useSyncExternalStore(subscribe, hydrated, prerendering)
  return [ready ? params : empty, setParams] as const
}
