import type { Metadata } from 'next';
import {
  Anton,
  Archivo,
  Instrument_Serif,
  JetBrains_Mono,
  Shippori_Mincho,
} from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const archivo = Archivo({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const shipporiMincho = Shippori_Mincho({
  weight: ['600', '800'],
  subsets: ['latin'],
  variable: '--font-shippori-mincho',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Harshit Kumar Sharma — Embedded Systems & FPGA Engineer (Vol. 01)',
  description:
    'Embedded Systems Engineer, Verilog FPGA Builder, and Published UWOC Researcher. Bare-metal firmware, ForgeFPGA display engines, and verifiable hardware systems.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    anton.variable,
    archivo.variable,
    instrumentSerif.variable,
    jetbrainsMono.variable,
    shipporiMincho.variable,
  ].join(' ');

  return (
    <html lang="en" data-accent="crimson" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
