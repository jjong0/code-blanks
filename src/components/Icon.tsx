const paths = {
  task: <path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />,
  chat: <path d="M5 5h14v11h-8l-4 4v-4H5zM9 10.5h6" />,
  write: <path d="M5 19l1-4.5L15.5 5l3.5 3.5L9.5 18zM13 7.5l3.5 3.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  again: <path d="M5 12a7 7 0 1 0 2.3-5.2M5 4.5v4h4" />,
  chev: <path d="M9 6l6 6-6 6" />,
  back: <path d="M15 6l-6 6 6 6" />,
  lock: <path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  wrong: <path d="M7 7l10 10M17 7L7 17" />,
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" fill="currentColor" stroke="none" />,
  flame: <path d="M12 3c.6 3.6 5.5 5.7 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.8 2.3-5.2.3 1.5 1 2.3 1.9 2.7C10.3 8.2 10.4 5.3 12 3z" />,
  heart: (
    <path
      d="M12 20.5s-7.6-4.5-9.6-9.2C1 7.9 3.1 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2 1.8-2 3.2-3.2 5.4-3.2 3.5 0 5.6 3.4 4.2 6.8-2 4.7-9.6 9.2-9.6 9.2z"
      fill="currentColor"
      stroke="none"
    />
  ),
  trophy: <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7" />,
  broken: (
    <path d="M12 20.5s-7.6-4.5-9.6-9.2C1 7.9 3.1 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2l-1.5 3 3 2-1.5 3M12 7.7c1.8-2 3.2-3.2 5.4-3.2 3.5 0 5.6 3.4 4.2 6.8-2 4.7-9.6 9.2-9.6 9.2" />
  ),
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "i" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
