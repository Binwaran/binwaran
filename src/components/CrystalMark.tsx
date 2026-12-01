type Props = { size?: number; detailed?: boolean; className?: string };

/** Crystal logo mark. Decorative — always pair with visible text. */
export function CrystalMark({ size = 26, detailed = true, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true" className={className}>
      <path d="M13 2 22 9 18 24H8L4 9Z" stroke="var(--mint)" strokeWidth="1.6" strokeLinejoin="round" />
      {detailed ? (
        <path d="M4 9h18M13 2 9 9l4 15 4-15-4-7" stroke="var(--mint-deep)" strokeWidth="1.2" strokeLinejoin="round" />
      ) : (
        <path d="M4 9h18" stroke="var(--mint-deep)" strokeWidth="1.2" />
      )}
    </svg>
  );
}
