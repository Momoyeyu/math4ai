const icons = {
  search: 'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  right: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  check: 'm5 12 4 4 10-10',
  sliders: 'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  book: 'M12 6C9 3.5 5 4 2 5v14c3-1 7-1.5 10 1 3-2.5 7-2 10-1V5c-3-1-7-1.5-10 1v14',
  path: 'M4 18a2 2 0 1 1 4 0 2 2 0 1 1-4 0m12-12a2 2 0 1 1 4 0 2 2 0 1 1-4 0M16 6H7a3 3 0 0 0 0 6h10a3 3 0 0 1 0 6H8',
  stars: 'M5 20v-5m7 5V9m7 11V4',
  chapter: 'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  eigen: 'M7 3H4v18h3M17 3h3v18h-3M8 8h1m6 0h1m-8 8h1m6 0h1',
  svd: 'm12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  projection: 'm3 18 18-9M6 6l3 6m7 2 2 4M6 5a1 1 0 1 1-2 0 1 1 0 1 1 2 0m14 14a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  differentiate: 'M4 4h16l-8 16L4 4Z',
  fit: 'M3 19 21 5M5 10h.5M10 7h.5M12 16h.5M18 13h.5M19 18h.5',
  smooth: 'M3 12h18M12 3v18M4 19c10 0 6-14 16-14',
  descent: 'M3 4c2 0 4 16 9 16s7-16 9-16M9 7l3 4 3-4m-3 4V3',
  newton: 'M4 20 20 4M3 9c3 6 10 13 18 8M12 12a1 1 0 1 0 0-.2',
  adaptive: 'M3 13h4l3-9 4 16 3-10 2 3h2',
  matrix: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};

export type IconName = keyof typeof icons;

export default function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={name === 'stars' ? 2.5 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>;
}
