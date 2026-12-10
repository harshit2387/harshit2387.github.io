'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AccentTheme,
  CAPABILITIES,
  EXPERIENCES,
  PROJECTS,
  ProjectItem,
  RECEIPTS,
  SHELF_ITEMS,
  SOCIAL_URLS,
  STACK_LAYERS,
} from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const ACCENTS: { id: AccentTheme; color: string; label: string }[] = [
  { id: 'crimson', color: '#c81d25', label: 'Crimson' },
  { id: 'cobalt', color: '#1d4ed8', label: 'Cobalt' },
  { id: 'emerald', color: '#15803d', label: 'Emerald' },
];

export function PortfolioApp() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [accent, setAccent] = useState<AccentTheme>('crimson');
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMotionEnabled(false);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('reduced-motion', !motionEnabled);

    if (!motionEnabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motionEnabled]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (!target) return;
    if (motionEnabled && lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -58 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <div ref={rootRef}>
      <header className="topbar">
        <a className="brand" href="#top" onClick={(e) => handleNav(e, '#top')}>
          <span className="badge">HK</span>
          <span className="mono">HARSHIT2387</span>
        </a>

        <nav className="navlinks mono">
          <a href="#work" onClick={(e) => handleNav(e, '#work')}>02 WORK</a>
          <a href="#stack" onClick={(e) => handleNav(e, '#stack')}>03 STACK</a>
          <a href="#about" onClick={(e) => handleNav(e, '#about')}>04 ABOUT</a>
          <a href="#contact" onClick={(e) => handleNav(e, '#contact')}>08 CONTACT</a>
        </nav>

        <div className="controls">
          <div className="dots" aria-label="Accent color">
            {ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`dot ${accent === item.id ? 'active' : ''}`}
                style={{ '--c': item.color } as React.CSSProperties}
                title={item.label}
                aria-label={`Set ${item.label} accent`}
                onClick={() => setAccent(item.id)}
              />
            ))}
          </div>
          <button
            type="button"
            className="motion-btn mono"
            onClick={() => setMotionEnabled((prev) => !prev)}
          >
            <span className="pulse" />
            {motionEnabled ? 'MOTION ON' : 'MOTION OFF'}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero paper">
          <div className="container">
            <div className="chapter-tag mono" data-hero-stagger>
              <span className="kanji">第一章</span> CHAPTER 01 · EMBEDDED SYSTEMS &amp; FPGA ENGINEER · MUMBAI / NEW DELHI, INDIA
            </div>
            <h1 className="hero-title" data-hero-stagger>
              HARSHIT KUMAR SHARMA
            </h1>
            <p className="hero-sub" data-hero-stagger>
              <em>Engineering bare-metal firmware, Verilog FPGA engines, and verifiable hardware systems,</em>{' '}
              <strong>from silicon registers to shipped prototypes.</strong>
            </p>
            <div className="hero-actions" data-hero-stagger>
              <a href="#work" className="btn btn-primary mono" onClick={(e) => handleNav(e, '#work')}>
                VIEW THE WORK &rarr;
              </a>
              <a href="#contact" className="btn btn-outline mono" onClick={(e) => handleNav(e, '#contact')}>
                START A COLLABORATION
              </a>
            </div>
            <div className="meta-strip" data-hero-stagger>
              <div>
                <span className="mono label">NOW</span>
                <p>Embedded Systems Intern @ Protoforma Nex3D &amp; Vicharak Campus Fellow</p>
              </div>
              <div>
                <span className="mono label">STACK</span>
                <p>Embedded C · C++ · Verilog HDL · STM32 · ESP32 · ForgeFPGA · FreeRTOS · Python</p>
              </div>
              <div>
                <span className="mono label">STATUS</span>
                <p>Published UWOC Researcher · Open to Core Hardware &amp; Embedded Roles</p>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker dark">
          <div className="ticker-track mono">
            {[0, 1].map((dup) => (
              <React.Fragment key={dup}>
                <span>EMBEDDED C</span><span>&spades;</span>
                <span>VERILOG HDL</span><span>&spades;</span>
                <span>STM32</span><span>&spades;</span>
                <span>FORGEFPGA</span><span>&spades;</span>
                <span>ESP32</span><span>&spades;</span>
                <span>BARE-METAL</span><span>&spades;</span>
                <span>FREERTOS</span><span>&spades;</span>
                <span>UWOC RESEARCH</span><span>&spades;</span>
                <span>GITHUB ACTIONS</span><span>&spades;</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <section id="work" className="section paper">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">02</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第二章</span> // CHAPTER 02 — SELECTED WORK
                </div>
                <h2 className="sec-title">SELECTED WORK</h2>
                <p className="sec-desc">
                  Six hardware, firmware, and research systems built from datasheets up. Open any panel for the full chapter.
                </p>
              </div>
            </div>

            <div className="projects-grid" data-stagger-group>
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="proj-card"
                  data-stagger-item
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                >
                  <div>
                    <div className="proj-meta mono">
                      <span>PROJECT {project.id}</span>
                      <span>{project.role}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="proj-stack mono">
                    <span>{project.stack}</span>
                    <strong>READ &rarr;</strong>
                  </div>
                </article>
              ))}
            </div>

            <div className="shelf-wrap" data-reveal>
              <div className="shelf-head">
                <span className="mono label">ALSO ON THE SHELF</span>
                <p>
                  <em>Every build as a volume.</em> <strong>Pull one out.</strong>
                </p>
              </div>
              <div className="shelf">
                {SHELF_ITEMS.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    className="spine"
                    onClick={() => {
                      if (item.project) setActiveProject(item.project);
                      else if (item.url) window.open(item.url, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <span className="spine-num mono">{item.num}</span>
                    <span className="spine-title">{item.title}</span>
                    <span className="spine-num mono">{item.num}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="ticker accent">
          <div className="ticker-track mono">
            {[0, 1, 2].map((dup) => (
              <React.Fragment key={dup}>
                <span>BARE-METAL</span><span>&spades;</span>
                <span>NO BLOAT</span><span>&hearts;</span>
                <span>REAL SILICON</span><span>&diams;</span>
                <span>DATASHEETS FIRST</span><span>&clubs;</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <section id="stack" className="section dark">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">03</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第三章</span> // CHAPTER 03 — THE STACK
                </div>
                <h2 className="sec-title">EVERY LAYER</h2>
                <p className="sec-desc">
                  Not a wall of logos. Every layer from FPGA lookup tables and microcontroller registers up to host tools and CI/CD.
                </p>
              </div>
            </div>
            <div className="stack-layers" data-stagger-group>
              {STACK_LAYERS.map((layer) => (
                <article key={layer.num} className="layer-card" data-stagger-item>
                  <div className="layer-top mono">
                    <span>{layer.num}</span>
                    <span>{layer.sub.toUpperCase()}</span>
                  </div>
                  <h3>{layer.cat}</h3>
                  <div className="chips mono">
                    {layer.items.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="used-in mono">USED IN: {layer.used}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section paper">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">04</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第四章</span> // CHAPTER 04 — STORY
                </div>
                <h2 className="sec-title">THE AUTHOR</h2>
              </div>
            </div>
            <div className="story-grid" data-stagger-group>
              <article className="story-card" data-stagger-item>
                <span className="mono idx">01</span>
                <h3>LPU · B.TECH CSE</h3>
                <p>
                  Pursuing B.Tech in Computer Science &amp; Engineering (Minor in IoT, Open Minor in Game Dev &amp; Graphics Programming) at Lovely Professional University, Class of 2027.
                </p>
              </article>
              <article className="story-card quote-card" data-stagger-item>
                <span className="mono idx">02</span>
                <blockquote>&ldquo;Read the reference manual, write the registers, prove it on real hardware.&rdquo;</blockquote>
                <p>
                  From ST7789 SPI display engines in 1,120-LUT ForgeFPGAs to custom ATmega328P memory allocators and defense R&amp;D radar validation, I build systems that work close to the metal.
                </p>
              </article>
              <article className="story-card" data-stagger-item>
                <span className="mono idx">03</span>
                <h3>PUBLISHED RESEARCHER</h3>
                <p>
                  Co-authored and published peer-reviewed research on Machine Learning–Enhanced Underwater Wireless Optical Communication (UWOC) with FEC in the <em>Journal of Optics and Photonics Research</em> (April 2026).
                </p>
              </article>
              <article className="story-card" data-stagger-item>
                <span className="mono idx">04</span>
                <h3>NOW</h3>
                <p>
                  Embedded Systems Engineer Intern at Protoforma Nex3D Parametrix LLP in Mumbai (building PrintSentry) and Fellow in the Vicharak Campus Fellowship building ShrikeGFX-HDL.
                </p>
              </article>
              <article className="story-card banner-card" data-stagger-item>
                <span className="mono idx">05</span>
                <div className="big-statement">
                  SILICON <span>&gt;</span> ABSTRACTIONS
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="experience" className="section dark">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">05</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第五章</span> // CHAPTER 05 — EXPERIENCE
                </div>
                <h2 className="sec-title">ON THE JOB</h2>
              </div>
            </div>
            <div className="exp-list" data-stagger-group>
              {EXPERIENCES.map((exp) => (
                <article key={exp.num} className="exp-card" data-stagger-item>
                  <div className="exp-top mono">
                    <span>{exp.period}</span>
                    <span className={exp.isCurrent ? 'tag-now' : ''}>{exp.badge}</span>
                  </div>
                  <div className="exp-head">
                    <span className="exp-num">{exp.num}</span>
                    <div>
                      <h3>{exp.title}</h3>
                      <p className="mono muted">{exp.org}</p>
                    </div>
                  </div>
                  {exp.bullets && (
                    <ul>
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  <div className="chips mono">
                    {exp.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="receipts" className="section paper">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">06</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第六章</span> // CHAPTER 06 — RECEIPTS
                </div>
                <h2 className="sec-title">THE RECEIPTS</h2>
                <p className="sec-desc">Published research, defense labs, fellowships, and hardware certifications.</p>
              </div>
            </div>
            <div className="receipts-grid" data-stagger-group>
              {RECEIPTS.map((r) => (
                <article key={r.no} className="receipt" data-stagger-item>
                  <div className="r-top mono">
                    <span>{r.no}</span>
                    <span>{r.category}</span>
                  </div>
                  <h3>{r.title}</h3>
                  <p className="mono muted">{r.meta}</p>
                  <p>{r.description}</p>
                  <div className="r-foot mono">
                    {r.footerUrl ? (
                      <a href={r.footerUrl} target="_blank" rel="noopener noreferrer">
                        {r.footerLabel}
                      </a>
                    ) : (
                      <span>{r.footerLabel}</span>
                    )}
                    <span className="stamp">{r.stamp}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section dark">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">07</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第七章</span> // CHAPTER 07 — CAPABILITIES
                </div>
                <h2 className="sec-title">WHAT I BUILD</h2>
                <p className="sec-desc">Core embedded, FPGA, and hardware-software engineering backed by real silicon builds.</p>
              </div>
            </div>
            <div className="cap-grid" data-stagger-group>
              {CAPABILITIES.map((cap) => (
                <article key={cap.idx} className="cap-card" data-stagger-item>
                  <span className="mono idx">{cap.idx}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                  <span className="mono proof">{cap.proof}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section paper">
          <div className="container">
            <div className="sec-head" data-reveal>
              <span className="big-num">08</span>
              <div>
                <div className="chapter-tag mono">
                  <span className="kanji">第八章</span> // CHAPTER 08 — CONTACT
                </div>
                <h2 className="sec-title">NEXT CHAPTER: YOUR HARDWARE.</h2>
                <p className="sec-desc">
                  Hiring for Embedded Systems, Firmware, or FPGA roles — or building something close to the metal? Let&rsquo;s connect.
                </p>
              </div>
            </div>
            <div className="contact-links mono" data-stagger-group>
              <a className="c-link" data-stagger-item href={SOCIAL_URLS.github} target="_blank" rel="noopener noreferrer">
                <span>GITHUB</span><span>HARSHIT2387 &nearr;</span>
              </a>
              <a className="c-link" data-stagger-item href={SOCIAL_URLS.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LINKEDIN</span><span>HARSHIT-KUMAR-SHARMA &nearr;</span>
              </a>
              <a className="c-link" data-stagger-item href={SOCIAL_URLS.x} target="_blank" rel="noopener noreferrer">
                <span>X / TWITTER</span><span>@HARSHITKUM005G &nearr;</span>
              </a>
              <a className="c-link" data-stagger-item href={SOCIAL_URLS.orcid} target="_blank" rel="noopener noreferrer">
                <span>ORCID RESEARCHER</span><span>0009-0002-0627-3678 &nearr;</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="colophon dark">
        <div className="container">
          <div className="vol-end" data-reveal>
            <div className="vol-headline">
              <span className="kanji-box">完</span>
              <h2>END OF VOLUME 01</h2>
            </div>
            <div className="manga-book" aria-hidden="true">
              <div className="book-spine mono">HARSHIT KUMAR SHARMA · VOL. 01</div>
              <div className="book-cover">
                <div className="book-top mono">
                  <span className="badge small">HK</span>
                  <span>VOL. 01</span>
                </div>
                <div className="book-art">
                  <div className="art-grid" />
                  <div className="art-chip mono">
                    SLG47910<br />STM32F4<br />AVR
                  </div>
                </div>
                <div className="book-title">
                  HARSHIT<br /><span>SHARMA</span>
                </div>
                <div className="book-sub mono">EMBEDDED &amp; FPGA ENGINEER</div>
              </div>
            </div>
          </div>

          <div className="footer-meta">
            <div>
              <span className="mono label">AUTHOR</span>
              <p>Harshit Kumar Sharma<br />Embedded Systems &amp; FPGA Engineer, India</p>
            </div>
            <div>
              <span className="mono label">SET IN</span>
              <p>Anton, Archivo, Instrument Serif,<br />JetBrains Mono, Shippori Mincho</p>
            </div>
            <div>
              <span className="mono label">SHIPPED WITH</span>
              <p>Next.js, TypeScript, GSAP, Lenis<br />&amp; GitHub Actions CI/CD</p>
            </div>
          </div>

          <div className="footer-bottom mono">
            <span>&copy; 2026 Harshit Kumar Sharma.</span>
            <a href="#top" onClick={(e) => handleNav(e, '#top')}>Read it again &uarr;</a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <div
          className="modal-backdrop open"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="modal-panel" role="dialog" aria-modal="true" aria-label={activeProject.title}>
            <button type="button" className="modal-close mono" onClick={() => setActiveProject(null)}>
              CLOSE [ESC]
            </button>
            <div className="mono modal-kicker">
              CHAPTER 02 // PROJECT {activeProject.id} · {activeProject.role}
            </div>
            <h3>{activeProject.title}</h3>
            <p>{activeProject.summary}</p>
            <ul>
              {activeProject.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="mono modal-stack">{activeProject.stack}</div>
            <a
              className="btn btn-primary mono"
              href={activeProject.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              OPEN REPOSITORY / SOURCE &nearr;
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
