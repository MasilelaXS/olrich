const paths = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  search: 'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Zm-2.5 6L22 22',
  menu: 'M2 5h20M2 12h20M2 19h20',
  close: 'M5 5l14 14M5 19 19 5',
  down: 'M5 9l7 7 7-7',
}
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  )
}
