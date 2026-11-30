import { motion } from 'framer-motion';
import { founders, profile } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function About() {
  return (
    <>
      <SectionHeading
        kicker="The Studio"
        title="Meet the Co-Founders"
        aside={<p className="max-w-xs text-sm text-mist">Engineering and infrastructure leadership for ambitious digital products.</p>}
      />
      <div className="gutter grid gap-5 lg:grid-cols-2 lg:gap-8">
        {founders.map((founder, index) => (
          <motion.div
            key={founder.name}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
          >
            <Tilt max={4} className="h-full rounded-2xl">
              <article className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-8">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
                <div className="flex items-center gap-4">
                  <img
                    src={founder.image}
                    alt={founder.imageAlt}
                    className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-white/15"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Co-Founder</p>
                    <h3 className="mt-2 font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{founder.name}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-mist">{founder.role}</p>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/75">{founder.focus}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                  {founder.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
      <p className="gutter mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-smoke">{profile.location}</p>
    </>
  );
}
