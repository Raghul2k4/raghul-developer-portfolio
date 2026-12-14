import {
  ArrowRight,
  CalendarDays,
  Cpu,
  Images,
  Lock,
  Phone,
  Sparkles,
  User,
  UtensilsCrossed,
  Zap,
} from 'lucide-react'
import type { Project } from '../data/content'

/**
 * Live HTML/CSS mockups for each project — never another maker's product
 * shot. The one exception is Sri Saraswathi Hotel, rendered from a real
 * screenshot of Rakul's own deployed site.
 */

function ChatVisual() {
  return (
    <div className="flex h-full flex-col bg-spruce p-4">
      <div className="flex items-center justify-between border-b border-bone/12 pb-2.5">
        <span className="font-display text-lg font-semibold">Chatify</span>
        <span className="flex items-center gap-1.5 text-[0.72rem] text-bone/60">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" /> 3 online
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 pt-3" aria-hidden="true">
        <p className="max-w-[72%] rounded-2xl rounded-bl-md bg-moss px-3.5 py-2 text-[0.83rem] leading-snug text-bone/85">
          Deploy went through clean this time
        </p>
        <p className="max-w-[72%] self-end rounded-2xl rounded-br-md bg-signal px-3.5 py-2 text-[0.83rem] leading-snug font-semibold text-spruce">
          Nice — checking the room now
        </p>
        <p className="max-w-[72%] rounded-2xl rounded-bl-md bg-moss px-3.5 py-2 text-[0.83rem] leading-snug text-bone/85">
          Presence dot updated for everyone, live
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 text-[0.8rem] text-bone/45">
        Message…
        <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-signal text-spruce">
          <ArrowRight size={13} strokeWidth={2.6} aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}

function P2PVisual() {
  const node =
    'h-11 w-11 rounded-full border border-bone/30 bg-pine flex items-center justify-center text-bone/80'
  return (
    <div className="relative flex h-full items-center justify-center bg-spruce p-6" aria-hidden="true">
      <svg viewBox="0 0 320 170" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
        <line x1="52" y1="42" x2="160" y2="85" stroke="#c8f04a" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="268" y1="42" x2="160" y2="85" stroke="#ede8da" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="52" y1="128" x2="160" y2="85" stroke="#ede8da" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="268" y1="128" x2="160" y2="85" stroke="#c8f04a" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="160" cy="85" r="5" fill="#c8f04a" />
      </svg>
      <span className={`${node} absolute top-[8%] left-[8%]`}>
        <User size={17} aria-hidden="true" />
      </span>
      <span className={`${node} absolute top-[8%] right-[8%]`}>
        <User size={17} aria-hidden="true" />
      </span>
      <span className={`${node} absolute bottom-[8%] left-[8%]`}>
        <User size={17} aria-hidden="true" />
      </span>
      <span className={`${node} absolute right-[8%] bottom-[8%]`}>
        <User size={17} aria-hidden="true" />
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-signal text-spruce">
        <Lock size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
    </div>
  )
}

function CrmVisual() {
  const steps = [
    { icon: Zap, label: 'Trigger', detail: 'New item arrives' },
    { icon: Cpu, label: 'Process', detail: 'Data prepared' },
    { icon: Sparkles, label: 'AI step', detail: 'LLM interprets' },
    { icon: ArrowRight, label: 'Action', detail: 'Workflow moves' },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 bg-spruce p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
      {steps.map((step, i) => (
        <span key={step.label} className="flex items-center gap-2.5">
          <span className="flex items-center gap-2.5 rounded-xl border border-bone/18 bg-pine px-3.5 py-2.5">
            <step.icon
              size={16}
              className={i === 2 ? 'text-signal' : 'text-bone/75'}
              aria-hidden="true"
            />
            <span>
              <span className="block text-[0.8rem] leading-tight font-bold">{step.label}</span>
              <span className="block text-[0.68rem] leading-tight text-bone/70">{step.detail}</span>
            </span>
          </span>
          {i < steps.length - 1 && (
            <ArrowRight size={14} className="hidden shrink-0 rotate-90 text-signal sm:block sm:rotate-0" aria-hidden="true" />
          )}
        </span>
      ))}
    </div>
  )
}

function VenueVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#101a12] p-6 text-center">
      <p className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold tracking-[0.12em] text-bone uppercase">
        JD Grand Hall
      </p>
      <p className="font-display text-[1.05rem] text-bone/65 italic">The Pinnacle of Elegance</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {[
          { icon: CalendarDays, label: 'Capacity' },
          { icon: Images, label: 'Gallery' },
          { icon: Phone, label: 'Enquire' },
        ].map((chip) => (
          <span
            key={chip.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-bone/25 px-3 py-1.5 text-[0.72rem] font-bold tracking-wide text-bone/80 uppercase"
          >
            <chip.icon size={12} aria-hidden="true" />
            {chip.label}
          </span>
        ))}
      </div>
    </div>
  )
}

function HotelVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0d0d0d]">
      {/* The captured screenshot centers the phone-width site on a grey page;
          scale into the frame so the site itself fills the card. */}
      <div className="h-full w-full scale-[3.05]">
        <img
          src="/assets/sri-saraswathi.png"
          alt="Sri Saraswathi Hotel website welcome screen — authentic South Indian specials"
          className="h-full w-full object-cover object-[50%_40%]"
          loading="lazy"
        />
      </div>
    </div>
  )
}

export default function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="visual-zoom h-full w-full">
      {project.visual === 'chat' && <ChatVisual />}
      {project.visual === 'p2p' && <P2PVisual />}
      {project.visual === 'crm' && <CrmVisual />}
      {project.visual === 'venue' && <VenueVisual />}
      {project.visual === 'hotel' && <HotelVisual />}
      {project.visual === 'pipeline' && <CrmVisual />}
    </div>
  )
}

export function HotelMenuHint() {
  return (
    <span className="inline-flex items-center gap-1.5 text-bone/60">
      <UtensilsCrossed size={14} aria-hidden="true" /> Menu-first, phone-ready
    </span>
  )
}
