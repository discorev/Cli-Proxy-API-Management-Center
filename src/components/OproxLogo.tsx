import mark from '@/assets/op.svg?inline';

type Props = { className: string; label: string; compact?: boolean };

export function OproxLogo({ className, label, compact = false }: Props) {
  return (
    <svg
      className={className}
      role="img"
      aria-label={label}
      viewBox={compact ? '0 0 570 382' : '0 0 1322 382'}
      fill="currentColor"
    >
      <image href={mark} width="570" height="382" />
      {!compact && (
        <>
          <path d="M588 53q0-20 20-20h46q20 0 20 20v8c24-26 46-35 66-35 26 0 39 14 34 36l-11 39q-5 18-22 14c-44-10-67 21-67 71v97q0 20-20 20h-46q-20 0-20-20Z" />
          <path fillRule="evenodd" d="M910 25a148 144 0 1 0 0 288 148 144 0 1 0 0-288Zm0 77a62 64 0 1 0 0 128 62 64 0 1 0 0-128Z" />
          <path d="M1051 56q-13-23 14-23h62q14 0 22 12l36 56 38-56q8-12 22-12h59q27 0 13 23l-79 107 80 117q14 23-13 23h-63q-14 0-22-12l-38-60-38 60q-8 12-22 12h-60q-27 0-13-23l82-117Z" />
        </>
      )}
    </svg>
  );
}
