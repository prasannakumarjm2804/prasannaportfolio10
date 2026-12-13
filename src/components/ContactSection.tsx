import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Code2,
  Globe,
  FolderOpen,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '../data/portfolioData';
import { LiveDot } from './LiveDot';

const TICKER_ITEMS = [
  { bold: 'AVAILABLE FOR INTERNSHIP', text: 'SOFTWARE DEVELOPER' },
  { bold: 'MERN STACK', text: 'AWS SERVERLESS' },
  { bold: 'ORACLE JAVA SE 17', text: 'OCI GEN AI 2025' },
  { bold: 'NVIDIA DEEP LEARNING', text: 'ORACLE APEX' },
  { bold: 'UI/UX DESIGNER', text: 'SSVEP BCI' },
];

export function ContactSection() {
  const copyText = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      toast.success(`${label} copied to clipboard`, {
        style: {
          background: '#1A1510',
          color: '#8B9E6B',
          border: '1px solid #8B9E6B',
          fontSize: '12px',
          letterSpacing: '2px',
        },
      });
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-t border-[#C9A84C]/15 bg-[#0F0B08] px-[5%] py-24"
      >
        <div className="font-cormorant pointer-events-none absolute top-1/2 -right-4 -translate-y-1/2 text-[14rem] leading-none font-light italic text-[#C9A84C]/[0.03] select-none sm:text-[18rem]">
          05
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="font-josefin flex items-center gap-4 text-[10px] tracking-[6px] text-[#8B9E6B] uppercase">
            <span className="h-[1px] w-10 bg-[#8B9E6B]" />
            05 — LET&apos;S CONNECT
          </div>
          <h2 className="font-cormorant mt-3 text-4xl font-light italic tracking-[4px] text-[#F5EDD8] sm:text-6xl">
            GET IN <span className="text-[#C9A84C]">TOUCH_</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Bio & Personal Dossier */}
            <div className="lg:col-span-5">
              <h3 className="font-cormorant text-4xl leading-[1.08] font-light italic tracking-[2px] text-[#F5EDD8] sm:text-5xl">
                Let&apos;s Build
                <br />
                <span className="bg-gradient-to-r from-[#C9A84C] to-[#C47B5A] bg-clip-text text-transparent">
                  Something
                  <br />
                  Remarkable
                </span>
              </h3>

              <p className="font-garamond mt-5 text-base leading-relaxed text-[#8A7A6A]">
                Currently pursuing M.Sc. Software Systems and open to full-time software
                engineering &amp; internship opportunities. Let&apos;s build something that matters.
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 border border-[#8B9E6B] bg-[#8B9E6B]/[0.05] px-4 py-2.5 font-josefin text-[10px] tracking-[3px] text-[#8B9E6B] uppercase">
                <LiveDot className="h-3.5 w-3.5" />
                {PROFILE.availability}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#C9A84C]/15 pt-6">
                {[
                  { k: 'DOB', v: PROFILE.dob, gold: false },
                  { k: 'NATIONALITY', v: PROFILE.nationality, gold: false },
                  { k: 'WILLING TO RELOCATE', v: PROFILE.relocate, gold: true },
                  { k: 'LANGUAGES', v: PROFILE.languages, gold: false },
                ].map((item) => (
                  <div key={item.k}>
                    <span className="font-josefin block text-[10px] tracking-[2px] text-[#8A7A6A]">
                      {item.k}
                    </span>
                    <span
                      className={`font-garamond mt-0.5 block text-sm ${
                        item.gold ? 'text-[#C9A84C]' : 'text-[#F5EDD8]'
                      }`}
                    >
                      {item.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Direct Contact Cards */}
            <div className="space-y-3 lg:col-span-7">
              <div className="bronze-card flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A84C]/20 text-[#C9A84C]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-josefin text-[9px] tracking-[3px] text-[#8A7A6A] uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-garamond text-sm text-[#F5EDD8] hover:text-[#C9A84C]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PROFILE.email, 'Email')}
                  className="font-josefin border border-[#C9A84C]/25 px-3 py-1 text-[10px] tracking-[2px] text-[#8A7A6A] uppercase transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
                >
                  COPY
                </button>
              </div>

              <div className="bronze-card flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A84C]/20 text-[#C9A84C]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-josefin text-[9px] tracking-[3px] text-[#8A7A6A] uppercase">
                      Phone
                    </div>
                    <div className="font-garamond text-sm text-[#F5EDD8]">
                      {PROFILE.phone}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PROFILE.phone, 'Phone')}
                  className="font-josefin border border-[#C9A84C]/25 px-3 py-1 text-[10px] tracking-[2px] text-[#8A7A6A] uppercase transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
                >
                  COPY
                </button>
              </div>

              <div className="bronze-card flex items-center gap-3.5 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A84C]/20 text-[#C9A84C]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-josefin text-[9px] tracking-[3px] text-[#8A7A6A] uppercase">
                    Location
                  </div>
                  <div className="font-garamond text-sm text-[#F5EDD8]">
                    {PROFILE.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { icon: Linkedin, label: 'LinkedIn', val: 'prasannakumar-j-m', href: PROFILE.socials.linkedin },
                  { icon: Github, label: 'GitHub', val: 'prasannakumarjm2804', href: PROFILE.socials.github },
                  { icon: Code2, label: 'LeetCode', val: 'FEWsD3Edge', href: PROFILE.socials.leetcode },
                  { icon: Globe, label: 'Website', val: 'prasannaportfolio10.vercel.app', href: PROFILE.socials.portfolio },
                ].map(({ icon: Icon, label, val, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="bronze-card flex items-center gap-3.5 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A84C]/20 text-[#C9A84C]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-josefin text-[9px] tracking-[3px] text-[#8A7A6A] uppercase">
                        {label}
                      </div>
                      <div className="font-garamond truncate text-sm text-[#C9A84C]">
                        {val}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href={PROFILE.socials.driveCerts}
                target="_blank"
                rel="noreferrer"
                className="bronze-card flex items-center gap-3.5 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A84C]/20 text-[#C9A84C]">
                  <FolderOpen className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-josefin text-[9px] tracking-[3px] text-[#8A7A6A] uppercase">
                    Certifications Vault
                  </div>
                  <div className="font-garamond text-sm text-[#C9A84C]">
                    View Certificates on Google Drive ↗
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Gold Ticker */}
      <div className="overflow-hidden border-y border-[#C9A84C]/15 bg-[#C9A84C]/[0.03] py-2.5">
        <div className="animate-ticker">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-josefin px-10 text-[10px] tracking-[5px] whitespace-nowrap text-[#8A7A6A] uppercase"
            >
              <b className="text-[#C9A84C]">{item.bold}</b> · {item.text} ·
            </span>
          ))}
        </div>
      </div>

      <footer className="border-t border-[#C9A84C]/15 px-[5%] py-7 text-center font-josefin text-[10px] tracking-[3px] text-[#8A7A6A] uppercase">
        © {new Date().getFullYear()} <span className="text-[#C9A84C]">{PROFILE.name}</span> — Engineered with passion &amp; precision
      </footer>
    </>
  );
}
