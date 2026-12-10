export type AccentTheme = 'crimson' | 'cobalt' | 'emerald';

export interface ProjectItem {
  id: string;
  role: string;
  title: string;
  summary: string;
  stack: string;
  url: string;
  highlights: string[];
}

export interface ShelfItem {
  num: string;
  title: string;
  project?: ProjectItem;
  url?: string;
}

export interface StackLayer {
  num: string;
  cat: string;
  sub: string;
  items: string[];
  used: string;
}

export interface ExperienceItem {
  num: string;
  period: string;
  badge: string;
  isCurrent?: boolean;
  title: string;
  org: string;
  bullets?: string[];
  chips: string[];
}

export interface ReceiptItem {
  no: string;
  category: string;
  title: string;
  meta: string;
  description: string;
  footerLabel: string;
  footerUrl?: string;
  stamp: 'VERIFIED' | 'RECEIVED';
}

export interface CapabilityItem {
  idx: string;
  title: string;
  description: string;
  proof: string;
}

export const SOCIAL_URLS = {
  github: 'https://github.com/harshit2387',
  linkedin: ['https:', '', 'www.linkedin.com', 'in', 'harshit-kumar-sharma'].join('/'),
  x: ['https:', '', 'x.com', 'HarshitKum005g'].join('/'),
  orcid: ['https:', '', 'orcid.org', '0009-0002-0627-3678'].join('/'),
  doi: ['https:', '', 'doi.org', '10.47852', 'bonviewJOPR62028116'].join('/'),
};

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    role: 'VICHARAK CAMPUS FELLOW · FPGA / RTL',
    title: 'SHRIKEGFX-HDL',
    summary:
      'Open-source Verilog HDL display controllers and font/graphics engine for ST7789 IPS SPI LCD & SSD1306/SH1106 OLED running inside 1,120 LUTs on Renesas ForgeFPGA.',
    stack: 'VERILOG HDL · FORGEFPGA · ST7789 · SPI',
    url: 'https://github.com/harshit2387/ShrikeGFX-HDL',
    highlights: [
      'Engineered deterministic SPI state machines and pixel streaming pipelines on Vicharak Shrike-Lite & Shrike-Fi boards (SLG47910).',
      'Optimized LUT utilization to render full-screen graphics and bitmap fonts without an external framebuffer.',
      'Documented architecture in a published Medium technical walkthrough and live hardware demo.',
    ],
  },
  {
    id: '02',
    role: 'PROTOFORMA NEX3D · HARDWARE PROTOTYPE',
    title: 'PRINTSENTRY',
    summary:
      'Real-time 3D printer filament feed-stoppage and tangle monitoring prototype combining filament-motion sensing with vibration sensor fusion.',
    stack: 'EMBEDDED C · STM32/ESP32 · SENSOR FUSION · FDM',
    url: SOCIAL_URLS.linkedin,
    highlights: [
      'Designed specifically for long-duration industrial prints on Elegoo Neptune 4 Plus and Neptune 4 Max printers.',
      'Fuses rotary/optical filament-feed signals with mechanical vibration signatures to cut false positives.',
      'Built end-to-end enclosure prototyping, firmware logic, and benchtop validation during Mumbai internship.',
    ],
  },
  {
    id: '03',
    role: 'DIAT (DU), DRDO · PUBLISHED RESEARCH',
    title: 'ML-ENHANCED UWOC',
    summary:
      'Peer-reviewed research integrating machine learning adaptive threshold decoding with Forward Error Correction (FEC) for robust underwater optical communication.',
    stack: 'PYTHON · RASPBERRY PI · FPGA · ML · FEC',
    url: SOCIAL_URLS.doi,
    highlights: [
      'Published in Journal of Optics and Photonics Research (Apr 2026 · DOI: 10.47852/bonviewJOPR62028116).',
      'Contributed as a Project Engineering Intern at DIAT DRDO OCBL Lab, Pune to an experimental pipeline achieving >85% turbidity classification across 50,000+ NTU data points.',
      'Created a real-time Raspberry Pi Tkinter GUI and helped reduce Bit Error Rate (BER) by 10% via dynamic threshold tuning.',
    ],
  },
  {
    id: '04',
    role: 'IOT + EDGE ML + ANDROID',
    title: 'WEIGHTSMART SCALE',
    summary:
      'IoT smart weighing scale with load-cell precision, real-time Z-score statistical tamper detection, OTA firmware updates, and a custom Android monitoring app.',
    stack: 'ESP32 · C/C++ · Z-SCORE ML · OTA · ANDROID APK',
    url: 'https://github.com/harshit2387/Smart-Weighing-machine',
    highlights: [
      'End-to-end hardware-to-mobile pipeline: load cell acquisition -> embedded firmware -> wireless telemetry -> custom Android APK.',
      'Implements statistical Z-score anomaly detection to flag abnormal weight manipulation in real time.',
      'Supports Over-The-Air (OTA) firmware updates for field-deployable maintenance.',
    ],
  },
  {
    id: '05',
    role: 'BARE-METAL EMBEDDED SYSTEMS',
    title: 'AVR BARE-METAL & MALLOC',
    summary:
      'Register-level ATmega328P OLED driver, custom dynamic memory allocator (my_malloc/my_free) with leak & double-free detection, linker script, and 2D graphics engine.',
    stack: 'EMBEDDED C · ATMEGA328P · I2C · LINKER SCRIPT',
    url: 'https://github.com/harshit2387/oled128_64_baremetalcode_for_arduino',
    highlights: [
      'Zero Arduino HAL dependencies — direct register manipulation for I2C/TWI, timers, and OLED rendering.',
      'Implemented Bresenham line, DDA, Midpoint Circle, scan-line fill, and raycasting primitives on 128x64 OLED.',
      'Built custom program entry point, bare-metal task scheduler, and active heap leak detector.',
    ],
  },
  {
    id: '06',
    role: 'GRAPHICS & AUTOMATION',
    title: 'GAME2.5D & CI/CD LAB',
    summary:
      'C++ raycasting and Min-Max AI game mechanics in Raylib alongside automated GitHub Actions CI/CD and Docker release pipelines built from scratch.',
    stack: 'C++ · RAYLIB · GITHUB ACTIONS · DOCKER',
    url: 'https://github.com/harshit2387/Game2_5D',
    highlights: [
      'Built 2.5D raycasting graphics and Min-Max AI decision-making with real-time Raylib rendering.',
      'Engineered CI/CD automation workflows in cicd-from-scratch for containerized testing and automated APK/web releases.',
    ],
  },
];

export const SHELF_ITEMS: ShelfItem[] = [
  ...PROJECTS.map((project) => ({ num: project.id, title: project.title, project })),
  { num: 'A1', title: 'JARVIS SMARTHOME', url: 'https://github.com/harshit2387/JARVIS-SmartHome' },
  { num: 'A2', title: 'TFT DRIVERS', url: 'https://github.com/harshit2387/TFT' },
  { num: 'A3', title: 'CICD FROM SCRATCH', url: 'https://github.com/harshit2387/cicd-from-scratch' },
  { num: 'A4', title: 'VICHARAK REPO', url: 'https://github.com/harshit2387/Vicharak' },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    num: '00',
    cat: 'LANGUAGES',
    sub: 'What I write in',
    items: ['Embedded C', 'C++', 'Verilog HDL', 'Python', 'MicroPython', 'CUDA', 'MATLAB', 'C#'],
    used: 'ALL PROJECTS',
  },
  {
    num: '01',
    cat: 'SILICON & MCUS',
    sub: 'What executes',
    items: ['STM32 (F446RE / F767ZI)', 'ESP32 / ESP32-S3', 'Renesas ForgeFPGA', 'ATmega328P', 'Raspberry Pi 4 / RP2040'],
    used: 'SHRIKEGFX · PRINTSENTRY · WEIGHTSMART',
  },
  {
    num: '02',
    cat: 'BARE-METAL & BUSES',
    sub: 'What talks to pins',
    items: ['Register-Level Drivers', 'Custom Linker Scripts', 'SPI · I2C · USART', 'FreeRTOS', 'BLE · OTA Updates'],
    used: 'AVR BARE-METAL · SHRIKEGFX',
  },
  {
    num: '03',
    cat: 'DISPLAYS & GRAPHICS',
    sub: 'What renders',
    items: ['ST7789 IPS LCD', 'SSD1306 / SH1106 OLED', 'Passive NFC e-Paper', 'Raylib · OpenGL', 'Unity · Qt6/QML'],
    used: 'SHRIKEGFX · GAME2.5D · OLED',
  },
  {
    num: '04',
    cat: 'RESEARCH & EDGE AI',
    sub: 'What analyzes',
    items: ['UWOC & FEC', 'Z-Score Anomaly Detection', 'Edge AI (Gemma)', 'Signal Processing', 'Tkinter Telemetry'],
    used: 'DIAT UWOC · WEIGHTSMART',
  },
  {
    num: '05',
    cat: 'TOOLS & CI/CD',
    sub: 'What ships it',
    items: ['ESP-IDF · STM32CubeIDE', 'Go Configure Hub', 'KiCad · FDM 3D Printing', 'GitHub Actions · Docker', 'Linux (Ubuntu / CentOS)'],
    used: 'PRINTSENTRY · CICD-FROM-SCRATCH',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    num: '01',
    period: 'SEP 2026 — PRESENT',
    badge: 'NOW',
    isCurrent: true,
    title: 'EMBEDDED SYSTEMS ENGINEER INTERN',
    org: 'PROTOFORMA NEX3D PARAMETRIX LLP · MUMBAI, INDIA (ON-SITE)',
    bullets: [
      'Developing PrintSentry, a real-time 3D printer filament feed-stoppage and tangle monitoring prototype using filament-motion and vibration sensor fusion for Elegoo Neptune 4 Plus & Max.',
      'Hands-on FDM prototyping, mechanical iteration, G-code slicing, and embedded product architecture for manufacturing reliability.',
    ],
    chips: ['PRINTSENTRY', 'STM32 / ESP32', 'SENSOR FUSION', 'CAD & FDM 3D PRINTING'],
  },
  {
    num: '02',
    period: 'SEP 2026 — PRESENT',
    badge: 'FELLOW',
    isCurrent: true,
    title: 'VICHARAK CAMPUS FELLOW',
    org: 'VICHARAK · RECONFIGURABLE HARDWARE',
    bullets: [
      'Architecting and documenting ShrikeGFX-HDL, an open-source suite of Verilog HDL display drivers and graphics engines (ST7789 IPS LCD & SSD1306/SH1106 OLED) for Renesas ForgeFPGA (SLG47910).',
      'Published technical deep-dives on Medium and hardware demonstrations for the FPGA community.',
    ],
    chips: ['VERILOG HDL', 'RENESAS FORGEFPGA', 'ST7789 SPI', 'OPEN SOURCE'],
  },
  {
    num: '03',
    period: 'JUN 2026 — JUL 2026',
    badge: '2 MOS',
    title: 'RESEARCH & DEVELOPMENT INTERN',
    org: 'TATA ADVANCED SYSTEMS LIMITED (TASL) · NOIDA, INDIA',
    bullets: [
      'Worked with the Testing & R&D Team on defense-oriented embedded systems, radar software systems, firmware, hardware-software integration, and system validation.',
    ],
    chips: ['RADAR SOFTWARE', 'DEFENSE EMBEDDED', 'SYSTEM VALIDATION', 'R&D'],
  },
  {
    num: '04',
    period: 'JUN 2025 — JUL 2025',
    badge: '2 MOS',
    title: 'PROJECT ENGINEERING INTERN',
    org: 'DIAT (DU), DRDO · OCBL LAB, PUNE, INDIA',
    bullets: [
      'Contributed as an intern to an ML-enhanced Underwater Wireless Optical Communication (UWOC) pipeline on Raspberry Pi & FPGA achieving >85% turbidity classification accuracy across 50,000+ NTU samples.',
      'Built a real-time Raspberry Pi Tkinter GUI for live telemetry and helped reduce bit error rate (BER) by 10% via dynamic threshold tuning.',
    ],
    chips: ['UWOC', 'RASPBERRY PI', 'FPGA', 'PYTHON & ML'],
  },
  {
    num: '05',
    period: 'MAR 2023 — MAY 2027',
    badge: 'EDUCATION',
    title: 'B.TECH, COMPUTER SCIENCE & ENGINEERING',
    org: 'LOVELY PROFESSIONAL UNIVERSITY · MINOR: IOT · OPEN MINOR: GAME DEV & GRAPHICS',
    chips: ['CLASS OF 2027', 'GITHUB CLUB', 'GATE 2027 CS'],
  },
];

export const RECEIPTS: ReceiptItem[] = [
  {
    no: 'RECEIPT NO. 01',
    category: 'PEER-REVIEWED',
    title: 'Journal of Optics & Photonics Research',
    meta: 'APR 2026 · DOI: 10.47852/bonviewJOPR62028116',
    description: 'Machine Learning–Enhanced UWOC System for Robust Underwater Communication with FEC Integration.',
    footerLabel: 'VIEW PAPER ↗',
    footerUrl: SOCIAL_URLS.doi,
    stamp: 'VERIFIED',
  },
  {
    no: 'RECEIPT NO. 02',
    category: 'DEFENSE R&D',
    title: 'Tata Advanced Systems Limited (TASL)',
    meta: 'SUMMER 2026 · NOIDA',
    description: 'Completed R&D internship in radar software systems, defense embedded hardware, and validation.',
    footerLabel: 'TESTING & R&D',
    stamp: 'VERIFIED',
  },
  {
    no: 'RECEIPT NO. 03',
    category: 'DRDO LAB',
    title: 'DIAT (DU), DRDO Pune',
    meta: 'SUMMER 2025 · OCBL LAB',
    description: 'Contributed to ML-based adaptive threshold decoding & real-time telemetry GUI for UWOC.',
    footerLabel: 'ORCID 0009-0002-0627-3678',
    stamp: 'VERIFIED',
  },
  {
    no: 'RECEIPT NO. 04',
    category: 'REGIONAL WINNER',
    title: 'SAP Hackfest 2025',
    meta: 'REGIONAL AWARD',
    description: 'Won regional-level recognition for an IoT-based sustainable business monitoring system.',
    footerLabel: 'IOT & EMBEDDED',
    stamp: 'RECEIVED',
  },
  {
    no: 'RECEIPT NO. 05',
    category: 'IISC BENGALURU',
    title: 'CeNSE Semiconductor Workshop',
    meta: 'NOV–DEC 2026 · IISC BENGALURU',
    description: 'Advanced Workshop on Semiconductor Manufacturing at Centre for Nano Science and Engineering.',
    footerLabel: 'SILICON FAB',
    stamp: 'VERIFIED',
  },
  {
    no: 'RECEIPT NO. 06',
    category: 'CERTIFIED',
    title: 'Bare-Metal & VLSI Credentials',
    meta: 'NPTEL IIT GUWAHATI · NIELIT · UDEMY',
    description: 'Advanced Embedded Systems Bare-Metal Ground Up, NIELIT VLSI for Beginners, and 12-week NPTEL ML & DL.',
    footerLabel: 'SCOPUS 60530125900',
    stamp: 'RECEIVED',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    idx: '01',
    title: 'BARE-METAL FIRMWARE',
    description:
      'Register-level drivers (SPI, I2C, USART, Timers), custom linker scripts, dynamic memory allocators, and deterministic task schedulers on STM32, ESP32, and AVR.',
    proof: 'PROOF: OLED BARE-METAL · PRINTSENTRY',
  },
  {
    idx: '02',
    title: 'FPGA & VERILOG HDL',
    description:
      'Resource-constrained RTL design, FSM display controllers, and high-speed SPI graphics engines engineered for Renesas ForgeFPGA and Tang Nano boards.',
    proof: 'PROOF: SHRIKEGFX-HDL · VICHARAK',
  },
  {
    idx: '03',
    title: 'END-TO-END IOT & EDGE AI',
    description:
      'Sensor fusion, load-cell anomaly detection, OTA firmware pipelines, Raspberry Pi telemetry dashboards, and companion Android apps.',
    proof: 'PROOF: WEIGHTSMART · UWOC SYSTEM',
  },
  {
    idx: '04',
    title: 'GRAPHICS & DEVOPS',
    description:
      '2D/2.5D raycasting engines, C++/Raylib/OpenGL systems, plus automated GitHub Actions CI/CD and Dockerized build workflows.',
    proof: 'PROOF: GAME2_5D · CICD-FROM-SCRATCH',
  },
];
