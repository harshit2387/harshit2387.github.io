"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/portfolio3d";
import { ProjectCard3D } from "@/components/ProjectCard3D";
import { SkillKeyboard3D } from "@/components/SkillKeyboard3D";
import { playKeyClick } from "@/lib/sound";

const EXPERIENCE = [
  {
    period: "SEP 2026 — PRESENT",
    badge: "NOW",
    num: "01",
    role: "EMBEDDED SYSTEMS ENGINEER INTERN",
    org: "PROTOFORMA NEX3D PARAMETRIX LLP · MUMBAI, INDIA (ON-SITE)",
    bullets: [
      "Developing PrintSentry, a real-time 3D printer filament feed-stoppage and tangle monitoring prototype using filament-motion and vibration sensor fusion for Elegoo Neptune 4 Plus & Max.",
      "Hands-on FDM prototyping, mechanical iteration, G-code slicing, and embedded product architecture for manufacturing reliability.",
    ],
    tags: ["PRINTSENTRY", "STM32 / ESP32", "SENSOR FUSION", "CAD & FDM 3D PRINTING"],
  },
  {
    period: "SEP 2026 — PRESENT",
    badge: "FELLOW",
    num: "02",
    role: "VICHARAK CAMPUS FELLOW",
    org: "VICHARAK · RECONFIGURABLE HARDWARE",
    bullets: [
      "Architecting and documenting ShrikeGFX-HDL, an open-source suite of Verilog HDL display drivers and graphics engines (ST7789 IPS LCD & SSD1306/SH1106 OLED) for Renesas ForgeFPGA (SLG47910).",
      "Published technical deep-dives on Medium and hardware demonstrations for the FPGA community.",
    ],
    tags: ["VERILOG HDL", "RENESAS FORGEFPGA", "ST7789 SPI", "OPEN SOURCE"],
  },
  {
    period: "JUN 2026 — JUL 2026",
    badge: "2 MOS",
    num: "03",
    role: "RESEARCH & DEVELOPMENT INTERN",
    org: "TATA ADVANCED SYSTEMS LIMITED (TASL) · NOIDA, INDIA",
    bullets: [
      "Worked with the Testing & R&D Team on defense-oriented embedded systems, radar software systems, firmware, hardware-software integration, and system validation.",
    ],
    tags: ["RADAR SOFTWARE", "DEFENSE EMBEDDED", "SYSTEM VALIDATION", "R&D"],
  },
  {
    period: "JUN 2025 — JUL 2025",
    badge: "2 MOS",
    num: "04",
    role: "PROJECT ENGINEERING INTERN",
    org: "DIAT (DU), DRDO · OCBL LAB, PUNE, INDIA",
    bullets: [
      "Contributed as an intern to an ML-enhanced Underwater Wireless Optical Communication (UWOC) pipeline on Raspberry Pi & FPGA achieving >85% turbidity classification accuracy across 50,000+ NTU samples.",
      "Built a real-time Raspberry Pi Tkinter GUI for live telemetry and helped reduce bit error rate (BER) by 10% via dynamic threshold tuning.",
    ],
    tags: ["UWOC", "RASPBERRY PI", "FPGA", "PYTHON & ML"],
  },
  {
    period: "MAR 2023 — MAY 2027",
    badge: "EDUCATION",
    num: "05",
    role: "B.TECH, COMPUTER SCIENCE & ENGINEERING",
    org: "LOVELY PROFESSIONAL UNIVERSITY · MINOR: IOT · OPEN MINOR: GAME DEV & GRAPHICS",
    bullets: [],
    tags: ["CLASS OF 2027", "GITHUB CLUB", "GATE 2027 CS"],
  },
];

const RECEIPTS = [
  {
    no: "01",
    tag: "PEER-REVIEWED",
    title: "Journal of Optics & Photonics Research",
    sub: "APR 2026 · DOI: 10.47852/bonviewJOPR62028116",
    desc: "Machine Learning–Enhanced UWOC System for Robust Underwater Communication with FEC Integration.",
    status: "VERIFIED",
    href: "https://doi.org/10.47852/bonviewJOPR62028116",
  },
  {
    no: "02",
    tag: "DEFENSE R&D",
    title: "Tata Advanced Systems Limited (TASL)",
    sub: "SUMMER 2026 · NOIDA",
    desc: "Completed R&D internship in radar software systems, defense embedded hardware, and validation.",
    status: "VERIFIED",
  },
  {
    no: "03",
    tag: "DRDO LAB",
    title: "DIAT (DU), DRDO Pune",
    sub: "SUMMER 2025 · OCBL LAB",
    desc: "Contributed to ML-based adaptive threshold decoding & real-time telemetry GUI for UWOC.",
    status: "VERIFIED",
  },
  {
    no: "04",
    tag: "REGIONAL WINNER",
    title: "SAP Hackfest 2025",
    sub: "REGIONAL AWARD",
    desc: "Won regional-level recognition for an IoT-based sustainable business monitoring system.",
    status: "RECEIVED",
  },
  {
    no: "05",
    tag: "IISC BENGALURU",
    title: "CeNSE Semiconductor Workshop",
    sub: "NOV–DEC 2026 · IISC BENGALURU",
    desc: "Advanced Workshop on Semiconductor Manufacturing at Centre for Nano Science and Engineering.",
    status: "VERIFIED",
  },
  {
    no: "06",
    tag: "CERTIFIED",
    title: "Bare-Metal & VLSI Credentials",
    sub: "NPTEL IIT GUWAHATI · NIELIT · UDEMY",
    desc: "Advanced Embedded Systems Bare-Metal Ground Up, NIELIT VLSI for Beginners, and 12-week NPTEL ML & DL.",
    status: "RECEIVED",
  },
];

export default function HomePage() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-[#111] selection:bg-[#c81e1e] selection:text-white">
      {/* Top Sticky Manga Header */}
      <header className="sticky top-0 z-50 border-b-2 border-[#111] bg-[#f5f2eb]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#top"
            onClick={() => playKeyClick(soundEnabled)}
            className="flex items-center gap-2 font-black tracking-tight"
          >
            <span className="border-2 border-[#111] bg-[#111] px-2 py-0.5 font-mono text-xs text-[#f5f2eb]">
              HK
            </span>
            <span className="text-sm uppercase sm:text-base">HARSHIT2387</span>
          </a>

          <nav className="hidden items-center gap-5 font-mono text-xs font-bold uppercase md:flex">
            <a href="#work" className="hover:text-[#c81e1e]">02 WORK</a>
            <a href="#stack" className="hover:text-[#c81e1e]">03 STACK</a>
            <a href="#about" className="hover:text-[#c81e1e]">04 ABOUT</a>
            <a href="#contact" className="hover:text-[#c81e1e]">08 CONTACT</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playKeyClick(soundEnabled);
                setMotionEnabled((m) => !m);
              }}
              className="cursor-pointer border-2 border-[#111] bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase hover:bg-[#111] hover:text-white"
            >
              {motionEnabled ? "MOTION ON" : "MOTION OFF"}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playKeyClick(true);
              }}
              className={`cursor-pointer border-2 border-[#111] px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                soundEnabled
                  ? "bg-[#c81e1e] text-white"
                  : "bg-white text-[#111]"
              }`}
            >
              {soundEnabled ? "SOUND ON" : "SOUND OFF"}
            </button>
          </div>
        </div>
      </header>

      {/* Chapter 01 — Hero */}
      <section
        id="top"
        className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-24"
      >
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          第一章 · CHAPTER 01 · EMBEDDED SYSTEMS & FPGA ENGINEER · MUMBAI / NEW DELHI, INDIA
        </p>
        <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          HARSHIT KUMAR SHARMA
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#222] sm:text-xl">
          Engineering bare-metal firmware, Verilog FPGA engines, and verifiable hardware systems,{" "}
          <span className="font-bold underline decoration-[#c81e1e] decoration-4 underline-offset-4">
            from silicon registers to shipped prototypes.
          </span>
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#work"
            onClick={() => playKeyClick(soundEnabled)}
            className="border-2 border-[#111] bg-[#111] px-6 py-3 font-mono text-xs font-bold uppercase text-[#f5f2eb] shadow-[5px_5px_0px_#c81e1e] transition-transform hover:-translate-y-0.5"
          >
            VIEW THE WORK →
          </a>
          <a
            href="#contact"
            onClick={() => playKeyClick(soundEnabled)}
            className="border-2 border-[#111] bg-white px-6 py-3 font-mono text-xs font-bold uppercase text-[#111] shadow-[5px_5px_0px_#111] transition-transform hover:-translate-y-0.5"
          >
            START A COLLABORATION
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t-2 border-[#111] pt-6 font-mono text-xs md:grid-cols-3">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#c81e1e]">
              NOW
            </span>
            Embedded Systems Intern @ Protoforma Nex3D & Vicharak Campus Fellow
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#c81e1e]">
              STACK
            </span>
            Embedded C · C++ · Verilog HDL · STM32 · ESP32 · ForgeFPGA · FreeRTOS · Python
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#c81e1e]">
              STATUS
            </span>
            Published UWOC Researcher · Open to Core Hardware & Embedded Roles
          </div>
        </div>
      </section>

      {/* Ticker Tape */}
      <div className="overflow-hidden border-b-2 border-[#111] bg-[#111] py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#f5f2eb]">
        <div className="whitespace-nowrap text-center">
          EMBEDDED C ♠ VERILOG HDL ♠ STM32 ♠ FORGEFPGA ♠ ESP32 ♠ BARE-METAL ♠ FREERTOS ♠ UWOC RESEARCH ♠ GITHUB ACTIONS
        </div>
      </div>

      {/* Chapter 02 — Selected Work (Strictly 4 Projects, 3D Tilt Cards) */}
      <section
        id="work"
        className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-20"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          02 第二章 // CHAPTER 02 — SELECTED WORK
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          SELECTED WORK
        </h2>
        <p className="mt-3 max-w-xl text-sm text-[#333]">
          Four flagship hardware, firmware, and research systems built from datasheets up. Hover for 3D perspective tilt — click any card with sound enabled.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              soundEnabled={soundEnabled}
            />
          ))}
        </div>
      </section>

      {/* Chapter 03 — Interactive 3D Mechanical Keyboard */}
      <section
        id="stack"
        className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-20"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          03 第三章 // CHAPTER 03 — THE STACK
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          INTERACTIVE 3D DECK
        </h2>
        <p className="mt-3 max-w-xl text-sm text-[#333]">
          Click any keycap — or press matching keys on your physical keyboard (C, V, S, E, F, A, R, P, L, G, K, D) — to hear mechanical switch feedback and inspect the layer.
        </p>

        <SkillKeyboard3D soundEnabled={soundEnabled} />
      </section>

      {/* Chapter 04 — About */}
      <section
        id="about"
        className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-20"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          04 第四章 // CHAPTER 04 — STORY
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          THE AUTHOR
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border-2 border-[#111] bg-white p-6 shadow-[6px_6px_0px_#111]">
            <span className="font-mono text-xs font-bold text-[#c81e1e]">01</span>
            <h3 className="mt-1 text-xl font-black uppercase">LPU · B.TECH CSE</h3>
            <p className="mt-2 text-sm text-[#333]">
              Pursuing B.Tech in Computer Science & Engineering (Minor in IoT, Open Minor in Game Dev & Graphics Programming) at Lovely Professional University, Class of 2027.
            </p>
          </div>
          <div className="border-2 border-[#111] bg-[#111] p-6 text-[#f5f2eb] shadow-[6px_6px_0px_#c81e1e]">
            <span className="font-mono text-xs font-bold text-[#c81e1e]">02</span>
            <p className="mt-2 text-lg font-bold italic">
              “Read the reference manual, write the registers, prove it on real hardware.”
            </p>
            <p className="mt-3 font-mono text-xs text-[#f5f2eb]/80">
              SILICON &gt; ABSTRACTIONS
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 05 — Experience */}
      <section className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-20">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          05 第五章 // CHAPTER 05 — EXPERIENCE
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          ON THE JOB
        </h2>

        <div className="mt-8 flex flex-col gap-5">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.num}
              className="border-2 border-[#111] bg-white p-6 shadow-[5px_5px_0px_#111]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="font-bold text-[#555]">{exp.period}</span>
                <div className="flex items-center gap-2">
                  <span className="border border-[#111] bg-[#c81e1e] px-2 py-0.5 text-[10px] font-bold text-white">
                    {exp.badge}
                  </span>
                  <span className="font-black text-[#111]">{exp.num}</span>
                </div>
              </div>
              <h3 className="mt-2 text-xl font-black uppercase">{exp.role}</h3>
              <p className="font-mono text-[11px] font-bold uppercase text-[#555]">
                {exp.org}
              </p>
              {exp.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#222]">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-[#111] bg-[#f5f2eb] px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 06 — Receipts */}
      <section className="mx-auto max-w-6xl border-b-2 border-[#111] px-4 py-16 sm:px-6 md:py-20">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          06 第六章 // CHAPTER 06 — RECEIPTS
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          THE RECEIPTS
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RECEIPTS.map((r) => (
            <div
              key={r.no}
              className="flex flex-col border-2 border-[#111] bg-white p-5 shadow-[4px_4px_0px_#111]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                <span>RECEIPT NO. {r.no}</span>
                <span className="text-[#c81e1e]">{r.tag}</span>
              </div>
              <h3 className="mt-2 text-lg font-black">{r.title}</h3>
              <p className="font-mono text-[10px] text-[#555]">{r.sub}</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#222]">
                {r.desc}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#111]/20 pt-2 font-mono text-[10px] font-bold">
                {r.href ? (
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#c81e1e] underline"
                  >
                    VIEW PAPER ↗
                  </a>
                ) : (
                  <span className="text-[#555]">HARDWARE RECORD</span>
                )}
                <span>{r.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 08 — Contact */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          08 第八章 // CHAPTER 08 — CONTACT
        </p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-6xl">
          NEXT CHAPTER: YOUR HARDWARE.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-[#333]">
          Hiring for Embedded Systems, Firmware, or FPGA roles — or building something close to the metal? Let’s connect.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs font-bold uppercase">
          <a
            href="https://github.com/harshit2387"
            target="_blank"
            rel="noreferrer"
            onClick={() => playKeyClick(soundEnabled)}
            className="border-2 border-[#111] bg-white px-4 py-2.5 shadow-[4px_4px_0px_#111] hover:bg-[#111] hover:text-white"
          >
            GITHUB HARSHIT2387 ↗
          </a>
          <a
            href="https://orcid.org/0009-0002-0627-3678"
            target="_blank"
            rel="noreferrer"
            onClick={() => playKeyClick(soundEnabled)}
            className="border-2 border-[#111] bg-white px-4 py-2.5 shadow-[4px_4px_0px_#111] hover:bg-[#111] hover:text-white"
          >
            ORCID 0009-0002-0627-3678 ↗
          </a>
        </div>

        <footer className="mt-16 border-t-2 border-[#111] pt-6 font-mono text-xs text-[#555] flex flex-wrap items-center justify-between gap-4">
          <span>完 · © 2026 Harshit Kumar Sharma · Vol. 01</span>
          <a href="#top" className="font-bold text-[#111] hover:text-[#c81e1e]">
            Read it again ↑
          </a>
        </footer>
      </section>
    </main>
  );
}
