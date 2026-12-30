import {
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Calendar,
  CalendarDays,
  Check,
  Database,
  Dumbbell,
  FileText,
  Fingerprint,
  Heart,
  Images,
  Laptop,
  MapPin,
  MessageCircle,
  Mic,
  Phone,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import type { Project } from '../data/content'

/**
 * Live HTML/CSS mockups for each project — never another maker's product
 * shot. The one exception is Sri Saraswathi Hotel, rendered from a real
 * screenshot of Rakul's own deployed site.
 */

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full flex-col bg-spruce p-4">{children}</div>
}

function AgentsVisual() {
  const rows = [
    { icon: Bot, label: 'Chief — plan', state: 'accepted', good: true },
    { icon: Search, label: 'Worker · research', state: 'proposal', good: false },
    { icon: FileText, label: 'Worker · writer', state: 'proposal', good: false },
    { icon: ShieldCheck, label: 'Chief — review', state: 'approved', good: true },
  ]
  return (
    <Frame>
      <div className="flex items-center justify-between border-b border-bone/12 pb-2.5">
        <span className="flex items-center gap-2 text-[0.82rem] font-bold">
          <Bot size={15} className="text-signal" aria-hidden="true" /> command-center
        </span>
        <span className="font-mono text-[0.68rem] text-bone/55">run #47 · replay</span>
      </div>
      <ol className="flex flex-1 flex-col justify-center gap-2 pt-3" aria-hidden="true">
        {rows.map((r) => (
          <li
            key={r.label}
            className="flex items-center gap-2.5 rounded-lg border border-bone/15 bg-pine px-3 py-2"
          >
            <r.icon size={15} className={r.good ? 'text-signal' : 'text-bone/70'} aria-hidden="true" />
            <span className="text-[0.8rem] font-semibold text-bone/85">{r.label}</span>
            <span
              className={`ml-auto inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[0.62rem] uppercase ${
                r.good ? 'bg-signal/15 text-signal' : 'bg-bone/10 text-bone/65'
              }`}
            >
              {r.good && <Check size={11} aria-hidden="true" />}
              {r.state}
            </span>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-1.5 pt-3 text-[0.72rem] text-bone/55">
        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
        Workers propose — only the commit service writes
      </p>
    </Frame>
  )
}

function RagVisual() {
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-bone/12 pb-2.5" aria-hidden="true">
        <FileText size={15} className="text-signal" aria-hidden="true" />
        <span className="text-[0.82rem] font-bold">policy-handbook.pdf</span>
        <span className="ml-auto rounded-full bg-bone/10 px-2 py-0.5 font-mono text-[0.62rem] text-bone/65">
          128 chunks
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5" aria-hidden="true">
        <p className="flex items-center gap-2 text-[0.78rem] text-bone/70">
          <Database size={14} className="text-signal" aria-hidden="true" />
          top-K chunks retrieved from ChromaDB
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-signal" style={{ opacity: 1 - i * 0.3 }} />
            ))}
          </span>
        </p>
        <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-signal px-3.5 py-2 text-[0.83rem] leading-snug font-semibold text-spruce">
          Based on §4.2 of your handbook — here is the answer…
        </p>
        <p className="flex items-center gap-1.5 text-[0.72rem] text-bone/55">
          <Sparkles size={12} className="text-signal" aria-hidden="true" /> answered only from your documents
        </p>
      </div>
    </Frame>
  )
}

function AnalyticsVisual() {
  const bars = [34, 52, 44, 68, 58, 82, 74]
  const leads = [
    { name: 'Lead A — priority high', tone: 'bg-signal' },
    { name: 'Lead B — follow up', tone: 'bg-bone/50' },
    { name: 'Lead C — nurture', tone: 'bg-bone/30' },
  ]
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-bone/12 pb-2.5" aria-hidden="true">
        <BarChart3 size={15} className="text-signal" aria-hidden="true" />
        <span className="text-[0.82rem] font-bold">customer insights</span>
        <span className="ml-auto font-mono text-[0.62rem] text-bone/55">MongoDB → FastAPI</span>
      </div>
      <div className="flex flex-1 items-end gap-2 px-1 pt-4" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`w-full rounded-t-sm ${i === bars.length - 2 ? 'bg-signal' : 'bg-bone/25'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <ul className="flex flex-col gap-1.5 pt-3" aria-hidden="true">
        {leads.map((l) => (
          <li key={l.name} className="flex items-center gap-2 text-[0.76rem] text-bone/75">
            <span className={`h-2 w-2 rounded-full ${l.tone}`} aria-hidden="true" />
            {l.name}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function DesktopVisual() {
  const tools = [
    { icon: Bot, label: 'Agent' },
    { icon: Mic, label: 'Voice' },
    { icon: Calendar, label: 'Calendar' },
    { icon: Bell, label: 'Alerts' },
  ]
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-bone/12 pb-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-bone/30" />
          ))}
        </span>
        <Laptop size={14} className="ml-2 text-signal" aria-hidden="true" />
        <span className="text-[0.82rem] font-bold">personal-agent</span>
      </div>
      <div className="flex flex-1 gap-3 pt-3" aria-hidden="true">
        <ul className="flex flex-col gap-1.5">
          {tools.map((t) => (
            <li
              key={t.label}
              className="flex items-center gap-2 rounded-md border border-bone/12 bg-pine px-2.5 py-1.5 text-[0.72rem] font-semibold text-bone/75"
            >
              <t.icon size={13} className="text-signal" aria-hidden="true" />
              {t.label}
            </li>
          ))}
        </ul>
        <div className="flex flex-1 flex-col justify-center rounded-lg border border-signal/40 bg-pine p-3">
          <p className="flex items-center gap-1.5 text-[0.78rem] font-bold">
            <ShieldCheck size={14} className="text-signal" aria-hidden="true" /> Permission needed
          </p>
          <p className="pt-1 text-[0.74rem] leading-snug text-bone/65">Write to ~/reports/summary.md?</p>
          <p className="flex gap-2 pt-2">
            <span className="rounded-full bg-signal px-2.5 py-1 text-[0.68rem] font-bold text-spruce">Allow</span>
            <span className="rounded-full border border-bone/30 px-2.5 py-1 text-[0.68rem] font-bold text-bone/75">
              Deny
            </span>
          </p>
        </div>
      </div>
    </Frame>
  )
}

function GymVisual() {
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-bone/12 pb-2.5" aria-hidden="true">
        <Dumbbell size={15} className="text-signal" aria-hidden="true" />
        <span className="text-[0.82rem] font-bold">GymFlow</span>
        <span className="ml-auto rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[0.62rem] text-signal">
          gym-scoped
        </span>
      </div>
      <div className="flex flex-1 items-center justify-center gap-5" aria-hidden="true">
        <span className="flex h-20 w-20 items-center justify-center rounded-xl border border-signal/50 bg-pine">
          <QrCode size={40} className="text-signal" aria-hidden="true" />
        </span>
        <ul className="flex flex-col gap-1.5 text-[0.76rem] text-bone/75">
          <li className="flex items-center gap-1.5">
            <Check size={13} className="text-signal" aria-hidden="true" /> Signed QR check-in
          </li>
          <li className="flex items-center gap-1.5">
            <Check size={13} className="text-signal" aria-hidden="true" /> 1 punch / day, server-checked
          </li>
          <li className="flex items-center gap-1.5">
            <Check size={13} className="text-signal" aria-hidden="true" /> Razorpay plan activated
          </li>
        </ul>
      </div>
    </Frame>
  )
}

function ChatVisual() {
  return (
    <div className="flex h-full flex-col bg-spruce p-4">
      <div className="flex items-center justify-between border-b border-bone/12 pb-2.5">
        <span className="font-display text-lg font-semibold">Chatify</span>
        <span className="flex items-center gap-1.5 text-[0.72rem] text-bone/60">
          <span className="h-2 w-2 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" /> 3 online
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

function PhoneFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center bg-spruce p-4">
      <div className="flex h-full w-[190px] flex-col overflow-hidden rounded-[1.6rem] border border-bone/25 bg-pine p-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
        <p className="flex items-center justify-center pb-2" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-bone/25" />
        </p>
        <p className="pb-2 text-center text-[0.78rem] font-bold">{title}</p>
        {children}
      </div>
    </div>
  )
}

function AttendVisual() {
  return (
    <PhoneFrame title="Attendly">
      <div className="flex flex-1 flex-col items-center justify-center gap-3" aria-hidden="true">
        <span className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-signal text-spruce">
          <Fingerprint size={26} aria-hidden="true" />
          <span className="pt-0.5 text-[0.6rem] font-bold tracking-wide uppercase">Punch in</span>
        </span>
        <p className="flex items-center gap-1 text-[0.7rem] text-bone/65">
          <MapPin size={12} className="text-signal" aria-hidden="true" /> Geofence verified · server
        </p>
        <p className="flex items-center gap-1 text-[0.7rem] text-bone/65">
          <QrCode size={12} className="text-signal" aria-hidden="true" /> or scan workplace QR
        </p>
      </div>
    </PhoneFrame>
  )
}

function NeedsVisual() {
  return (
    <PhoneFrame title="NEEDS">
      <div className="flex flex-1 flex-col gap-2 pt-1" aria-hidden="true">
        <div className="rounded-xl border border-bone/15 bg-spruce p-2.5">
          <p className="text-[0.74rem] leading-snug font-bold">Need a ladder for Saturday morning</p>
          <p className="flex items-center gap-1 pt-1 text-[0.66rem] text-bone/60">
            <MapPin size={11} className="text-signal" aria-hidden="true" /> nearby · today
          </p>
          <p className="mt-2 flex items-center gap-1.5">
            <span className="rounded-full bg-signal px-2 py-0.5 text-[0.64rem] font-bold text-spruce">
              I can help
            </span>
            <span className="flex items-center gap-1 text-[0.66rem] text-bone/65">
              <MessageCircle size={11} aria-hidden="true" /> chat
            </span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl border border-signal/40 bg-spruce p-2.5 text-[0.7rem] font-semibold text-bone/80">
          <Heart size={13} className="text-signal" aria-hidden="true" /> Request fulfilled +1 reputation
        </div>
        <p className="pt-1 text-center font-mono text-[0.6rem] tracking-wide text-bone/50 uppercase">
          no buying · no selling
        </p>
      </div>
    </PhoneFrame>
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
      {project.visual === 'agents' && <AgentsVisual />}
      {project.visual === 'rag' && <RagVisual />}
      {project.visual === 'analytics' && <AnalyticsVisual />}
      {project.visual === 'desktop' && <DesktopVisual />}
      {project.visual === 'gym' && <GymVisual />}
      {project.visual === 'chat' && <ChatVisual />}
      {project.visual === 'mobile-attend' && <AttendVisual />}
      {project.visual === 'mobile-needs' && <NeedsVisual />}
      {project.visual === 'venue' && <VenueVisual />}
      {project.visual === 'hotel' && <HotelVisual />}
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
