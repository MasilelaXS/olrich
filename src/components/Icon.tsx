const paths = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  search: 'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Zm-2.5 6L22 22',
  menu: 'M2 5h20M2 12h20M2 19h20',
  close: 'M5 5l14 14M5 19 19 5',
  down: 'M5 9l7 7 7-7',
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  chat: 'M21.5 12a9.5 9.5 0 0 1-14 8.4L2 22l1.6-5.5a9.5 9.5 0 1 1 17.9-4.5Zm-13-5L7 8c.3 4 5.5 9 9 9l1.1-2-3-1.8-1.2 1-3.1-3.1 1-1.3Z',
  cap: 'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  compare: 'M2 4h7v16H2zM15 4h7v16h-7z',
  plus: 'M4 12h16M12 4v16',
  check: 'M4 13l5 5L20 6',
  book: 'M3 4h4q5 0 5 3 0-3 5-3h4v15h-4q-5 0-5 2 0-2-5-2H3zM12 7v14',
}
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  )
}
