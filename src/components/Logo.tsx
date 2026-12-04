export default function Logo({ tamanho = 32 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1e3a8a" />
      <g fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 7 7 11.5 16 16l9-4.5L16 7Z" />
        <path d="m7 16 9 4.5 9-4.5" />
        <path d="m7 20.5 9 4.5 9-4.5" />
      </g>
    </svg>
  );
}
