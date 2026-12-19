import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('size-9 shrink-0', className)}
    >
      <defs>
        <linearGradient id="cfs-grad" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="39" height="39" rx="9.5" fill="#09090b" stroke="url(#cfs-grad)" strokeOpacity="0.55" />
      <path
        d="M9 28.5c4.2 0 6.3-2.6 8.2-6.1 1.9-3.4 3.6-6.4 8.3-6.4H30"
        stroke="url(#cfs-grad)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25.5 10.5 31 16l-5.5 5.5" stroke="url(#cfs-grad)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 31l3.2-5.4h-3.4L20 20.2" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="text-base leading-none tracking-tight sm:text-lg">
        <span className="font-semibold text-foreground">Conversion Flow</span>{' '}
        <span className="font-normal text-zinc-400">Studios</span>
      </span>
    </span>
  )
}
