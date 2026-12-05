import Image from 'next/image';
import type { CSSProperties } from 'react';
import Magnetic from './Magnetic';
import SpinSeal from './SpinSeal';
import { projects, contactInfo } from '@/data/portfolio';

// Each stacked card sticks a little lower than the one before it, so their top edges stay visible.
const STACK_TOP_PX = 104;
const STACK_STEP_PX = 12;
// Cards differ in height, so a taller card underneath would show below a shorter one stacked on top.
// Each card carries an ink-coloured strip (::after) that covers the card it slides over. It starts just
// above the card's bottom edge, behind the card's own content (isolate + -z-10), so it also fills in
// the rounded bottom corners.
const STACK_COVER =
  "isolate after:pointer-events-none after:absolute after:inset-x-0 after:top-[calc(100%-24px)] after:-z-10 after:h-[144px] after:bg-ink after:content-[''] last:after:hidden";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-ink px-[clamp(18px,3.2vw,44px)] pb-[clamp(90px,12vw,170px)] pt-[clamp(70px,9vw,130px)] text-cream"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-[clamp(38px,5vw,74px)] flex flex-wrap items-end justify-between gap-7">
          <div>
            <div className="mb-5 flex items-baseline gap-3.5">
              <span className="font-serif text-[15px] text-acc">03</span>
              <span className="text-[11px] uppercase tracking-[.18em] text-cream/50">Selected projects</span>
            </div>
            <h2 className="text-[clamp(34px,5.6vw,86px)] font-medium leading-[.98] tracking-[-.04em]">
              Things I&apos;ve
              <br />
              <span className="font-serif italic text-acc">built</span>
            </h2>
          </div>
          <p className="min-w-0 max-w-[330px] text-[14.5px] leading-[1.7] text-cream/60">
            Six systems, heaviest first: real-time messaging, AI triage, self-checking LLM pipelines and a
            national-scale C++ router. Scroll, they stack.
          </p>
        </div>

        <div className="relative">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`sticky mb-12 last:mb-0 top-[var(--stack-top)] max-[860px]:top-[84px] ${STACK_COVER}`}
              style={{ '--stack-top': `${STACK_TOP_PX + i * STACK_STEP_PX}px` } as CSSProperties}
            >
              <div className="grid grid-cols-1 overflow-hidden rounded-[14px] border border-cream/10 bg-[#16191c] min-[600px]:grid-cols-2">
                <div className="flex min-h-[clamp(380px,46vw,520px)] flex-col justify-between gap-[26px] p-[clamp(28px,3.2vw,52px)] max-[860px]:min-h-0 max-[860px]:gap-4 max-[860px]:p-[22px]">
                  <div>
                    <div className="mb-[22px] flex items-center justify-between gap-4">
                      <span className="font-serif text-[44px] leading-none text-acc">{project.number}</span>
                      <span className="text-[11px] uppercase tracking-[.14em] text-cream/45">{project.date}</span>
                    </div>
                    <h3 className="mb-3.5 text-[clamp(24px,2.9vw,42px)] font-medium leading-[1.06] tracking-[-.03em]">
                      {project.title}
                    </h3>
                    <p className="mb-5 max-w-[460px] text-[14.5px] leading-[1.7] text-cream/62">
                      {project.description}
                    </p>
                    <dl className="grid grid-cols-3 items-start gap-x-[clamp(12px,1.6vw,24px)] border-t border-cream/10 pt-5">
                      {project.stats.map((s) => (
                        <div key={s.label} className="flex min-w-0 flex-col-reverse">
                          <dt className="mt-2 text-[11.5px] leading-[1.45] text-cream/50">{s.label}</dt>
                          <dd className="text-[clamp(19px,1.9vw,28px)] font-medium leading-none tracking-[-.02em] [overflow-wrap:anywhere]">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-[18px]">
                    <div className="flex flex-wrap gap-[7px]">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-cream/18 px-3 py-1.5 text-[11.5px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-view
                      className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-cream px-5 py-[13px] text-[12.5px] tracking-[.03em] text-ink hover:text-ink"
                    >
                      {project.link.label} ↗
                    </a>
                  </div>
                </div>
                <div className="relative hidden min-[600px]:block min-h-[clamp(240px,30vw,520px)] overflow-hidden bg-cream max-[860px]:min-h-[44vw] max-[860px]:max-h-[200px] max-[520px]:min-h-[150px]">
                  {/* Diagrams are shown whole; multiply blends their white background into the cream panel. */}
                  <Image
                    src={project.image}
                    alt={`${project.title} system architecture`}
                    fill
                    sizes="(max-width: 600px) 100vw, 50vw"
                    className="object-contain p-[clamp(18px,2.6vw,40px)] mix-blend-multiply"
                  />
                  <SpinSeal
                    text={`${project.tags[0].toUpperCase()} · ${project.date.toUpperCase()} · `}
                    backdrop
                    className="absolute bottom-5 left-5 h-[92px] w-[92px]"
                    center={
                      <text x={100} y={110} textAnchor="middle" className="fill-acc" style={{ fontSize: 26 }}>
                        →
                      </text>
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(56px,7vw,96px)] flex flex-wrap items-end justify-between gap-8 rounded-[14px] border border-acc/40 bg-[#16191c] p-[clamp(28px,3.2vw,52px)] max-[860px]:p-[22px]">
          <div className="min-w-0 max-w-[640px]">
            <div className="mb-4 flex items-center gap-[11px]">
              <span className="ms-pulse h-[7px] w-[7px] rounded-full bg-acc" />
              <span className="text-[11px] uppercase tracking-[.18em] text-cream/50">Freelance · on Fiverr</span>
            </div>
            <h3 className="mb-4 text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.04] tracking-[-.03em]">
              Have a system <span className="font-serif italic font-normal text-acc">in mind?</span>
            </h3>
            <p className="text-pretty text-[14.5px] leading-[1.7] text-cream/60">
              Send me what you&apos;re building: a web app, an AI feature, a real-time back end, a cloud pipeline or a
              performance problem. I&apos;ll reply with questions and a proposed plan before any work starts.
            </p>
          </div>
          <Magnetic
            href={contactInfo.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-view
            className="items-center gap-3 whitespace-nowrap rounded-full bg-acc px-[28px] py-[17px] text-[14px] tracking-[.02em] text-cream shadow-[0_6px_22px_rgba(34,70,58,.28)] hover:text-cream"
          >
            Hire me on Fiverr <span className="text-[15px]">↗</span>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
