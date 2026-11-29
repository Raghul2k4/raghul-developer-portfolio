import { useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/profile'
import MaskLine from './MaskLine'
import SectionHead from './SectionHead'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
  { label: 'Résumé', value: 'Download PDF', href: profile.resumeHref, download: true },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="border-t border-paper/20 pb-[clamp(56px,7vw,110px)]">
      <SectionHead index="05" hint="Say hello" title="Contact" invert />

      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 gap-12 px-gutter pt-2 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-expanded text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.92] font-extrabold tracking-[-0.015em] uppercase">
            <MaskLine>Let's build</MaskLine>
            <MaskLine delay={0.08}>
              <em className="font-serif font-normal tracking-normal text-accent normal-case">
                something
              </em>{' '}
              real.
            </MaskLine>
          </h2>

          <p className="mt-7 max-w-[46ch] leading-[1.75] text-paper/60">
            Have a product idea, a RAG pipeline that needs grounding, or a role where an AI
            developer who actually ships would help? My inbox is open — I reply within a day.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-3 [overflow-wrap:anywhere] border-b border-paper/20 pb-2 font-serif text-[clamp(1.4rem,3.2vw,2.8rem)] italic transition-colors hover:border-accent hover:text-accent"
          >
            {profile.email}
            <ArrowUpRight className="flex-none text-accent" size={30} aria-hidden="true" />
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={copyEmail}
              className={`rounded-full border px-5 py-3 font-mono text-[0.66rem] tracking-[0.12em] uppercase transition-colors ${
                copied
                  ? 'border-accent text-accent'
                  : 'border-paper/25 text-paper/70 hover:border-paper hover:text-paper'
              }`}
            >
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
            <a
              href={profile.resumeHref}
              download="Rakul-R-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 font-mono text-[0.66rem] tracking-[0.12em] text-ink uppercase transition-colors hover:bg-accent hover:text-paper"
            >
              <Download size={13} strokeWidth={2} aria-hidden="true" />
              Download résumé
            </a>
          </div>
        </div>

        <div className="self-end">
          <ul className="border-t border-paper/20">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.download ? { download: 'Rakul-R-Resume.pdf' } : {})}
                  {...(link.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                  className="flex items-center justify-between gap-4 border-b border-paper/20 py-5 transition-[padding] duration-300 ease-expo hover:pl-3"
                >
                  <span className="font-mono text-[0.62rem] tracking-[0.12em] text-paper/50 uppercase">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-3 text-[1rem] font-medium">
                    {link.value}
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2}
                      className="flex-none text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
            <li>
              <div className="flex items-center justify-between gap-4 border-b border-paper/20 py-5">
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-paper/50 uppercase">
                  Location
                </span>
                <span className="text-[1rem] font-medium">Nazareth, Tamil Nadu, India</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
