import { BellRing, CheckCheck, Zap } from 'lucide-react'

const messages = [
  { from: 'lead', text: 'Hi! Saw your gym page. What are the monthly fees?', time: '9:41 PM', delay: 600 },
  {
    from: 'bot',
    text: 'Hey Rahul! Monthly plans start at ₹1,499 with a free trial session. Want to book one?',
    time: '9:41 PM',
    delay: 1300,
  },
  { from: 'lead', text: 'Yes, tomorrow morning works', time: '9:42 PM', delay: 2000 },
  {
    from: 'bot',
    text: 'Done! Your trial is booked for 7:00 AM. See you tomorrow',
    time: '9:42 PM',
    delay: 2700,
  },
] as const

export function ChatPreview() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-float">
      <div
        className="absolute -top-5 -left-3 z-10 flex animate-msg-in items-center gap-3 rounded-xl border border-emerald-500/30 bg-zinc-900/90 px-3 py-2.5 shadow-xl shadow-emerald-500/10 backdrop-blur-md sm:-left-8"
        style={{ animationDelay: '300ms' }}
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
          <BellRing className="size-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="text-xs font-semibold text-foreground">New lead captured</span>
          <span className="text-xs text-zinc-400">From your landing page</span>
        </span>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-emerald-500/10 backdrop-blur-md">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-sm font-bold text-zinc-950">
            FX
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">FitZone Gym</span>
            <span className="flex items-center gap-1 text-xs text-emerald-400">
              <Zap className="size-3" aria-hidden="true" />
              Auto-reply active
            </span>
          </span>
        </div>

        <ul className="flex flex-col gap-3 p-4" aria-label="Example WhatsApp conversation">
          {messages.map((message, index) => (
            <li
              key={index}
              className={`flex animate-msg-in ${message.from === 'bot' ? 'justify-end' : 'justify-start'}`}
              style={{ animationDelay: `${message.delay}ms` }}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  message.from === 'bot'
                    ? 'rounded-br-md bg-emerald-500/90 text-zinc-950'
                    : 'rounded-bl-md border border-white/10 bg-white/[0.06] text-foreground'
                }`}
              >
                <p>{message.text}</p>
                <span
                  className={`mt-1 flex items-center justify-end gap-1 text-[11px] ${
                    message.from === 'bot' ? 'text-zinc-900/70' : 'text-zinc-500'
                  }`}
                >
                  {message.time}
                  {message.from === 'bot' && <CheckCheck className="size-3.5" aria-hidden="true" />}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="absolute -right-2 -bottom-5 flex animate-msg-in items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-2 backdrop-blur-md sm:-right-6"
        style={{ animationDelay: '3200ms' }}
      >
        <span className="text-xs text-zinc-400">Replied in</span>
        <span className="text-sm font-semibold text-gradient">3 seconds</span>
      </div>
    </div>
  )
}
