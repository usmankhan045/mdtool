'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import LogoMark from './LogoMark';

// Converters live in the "Tools" menu. The panel is always rendered (only hidden
// visually), so every tool link stays in the HTML on every page for crawlers.
const TOOLS = [
  { href: '/markdown-to-pdf', label: 'Markdown to PDF', badge: 'PDF', tone: 'bg-rose-50 text-rose-700 ring-rose-200' },
  { href: '/markdown-to-word', label: 'Markdown to Word', badge: 'DOCX', tone: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  { href: '/markdown-to-html', label: 'Markdown to HTML', badge: 'HTML', tone: 'bg-orange-50 text-orange-700 ring-orange-200' },
  { href: '/markdown-to-text', label: 'Markdown to Plain Text', badge: 'TXT', tone: 'bg-zinc-50 text-zinc-700 ring-zinc-200' },
  { href: '/html-to-markdown', label: 'HTML to Markdown', badge: 'MD', tone: 'bg-violet-50 text-violet-700 ring-violet-200' },
  { href: '/word-to-markdown', label: 'Word to Markdown', badge: 'MD', tone: 'bg-violet-50 text-violet-700 ring-violet-200' },
  { href: '/markdown-table-generator', label: 'Table Generator', badge: 'TABLE', tone: 'bg-amber-50 text-amber-700 ring-amber-200' },
];

const HOME = { href: '/', label: 'Home' };

const LINKS = [
  { href: '/markdown-editor', label: 'MD Editor' },
  { href: '/markdown-guide', label: 'MD Guide' },
  { href: '/markdown-cheat-sheet', label: 'MD Cheat Sheet' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

const pressable = 'transition-transform duration-150 ease-out active:scale-[0.97]';

export default function Header() {
  const pathname = usePathname();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mouse users get hover-to-open; a short close delay lets the cursor cross the
  // gap between the trigger and the panel. Touch/pen keep click-to-toggle.
  const openOnHover = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setToolsOpen(true);
  };
  const closeOnLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => setToolsOpen(false), 150);
  };

  // Close menus on navigation (reset during render when the route changes).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setToolsOpen(false);
    setMobileOpen(false);
  }

  // Once the page scrolls, drop the band so the pill floats over the content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape and outside clicks close the Tools menu.
  useEffect(() => {
    if (!toolsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setToolsOpen(false);
    const onClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [toolsOpen]);

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const toolActive = pathname === '/tools' || TOOLS.some((t) => pathname === t.href);
  const linkClass = (active: boolean) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      active ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 px-3 py-3 transition-colors duration-200 sm:px-4 ${scrolled ? 'bg-transparent' : 'bg-page'}`}
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between gap-4 rounded-full bg-white pl-5 pr-2 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.35)] ring-1 ring-zinc-900/5">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-zinc-900">
            <LogoMark className="h-7 w-7 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-rotate-6" />
            MDTool
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <Link href={HOME.href} className={linkClass(pathname === HOME.href)}>
              {HOME.label}
            </Link>

            <div ref={toolsRef} className="relative" onPointerEnter={openOnHover} onPointerLeave={closeOnLeave}>
              <Link
                href="/tools"
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 ${linkClass(toolActive || toolsOpen)}`}
              >
                Tools
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ease-out ${toolsOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path fillRule="evenodd" d="M5.2 7.2a.75.75 0 0 1 1.06 0L10 10.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L5.2 8.26a.75.75 0 0 1 0-1.06z" clipRule="evenodd" />
                </svg>
              </Link>

              {/* Always in the DOM (crawlable); shown with a quick scale + fade from the trigger. */}
              <div
                id="tools-menu"
                className={`absolute left-1/2 top-full z-50 mt-3 w-[34rem] before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-[''] -translate-x-1/2 origin-top rounded-2xl bg-white p-2 shadow-[0_1px_2px_rgba(24,24,27,0.04),0_20px_44px_-12px_rgba(24,24,27,0.22)] ring-1 ring-zinc-900/[0.07] transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                  toolsOpen ? 'visible scale-100 opacity-100' : 'invisible scale-[0.97] opacity-0'
                }`}
              >
                <ul className="grid grid-cols-2 gap-1">
                  {TOOLS.map((tool) => (
                    <li key={tool.href}>
                      <Link
                        href={tool.href}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 ${
                          pathname === tool.href ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-700'
                        }`}
                      >
                        <span className={`w-14 shrink-0 rounded-md py-0.5 text-center font-mono text-[10px] font-semibold ring-1 ring-inset ${tool.tone}`}>
                          {tool.badge}
                        </span>
                        {tool.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/batch-plus" className="mt-2 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-100">
                  <span>Batch+ <span className="ml-2 font-normal text-blue-700">Larger batches when you need them</span></span><span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={linkClass(pathname === link.href || pathname.startsWith(`${link.href}/`))}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link href="/batch-plus" className={`hidden items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-100 xl:inline-flex ${pathname.startsWith('/batch-plus') ? 'ring-2 ring-blue-100' : ''}`}>
              Batch+ <span aria-hidden="true" className="ml-1">↗</span>
            </Link>
            <Link
              href="/tools"
              className={`hidden rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 sm:inline-flex ${pressable}`}
            >
              Start converting
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
              className={`flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 lg:hidden ${pressable}`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu: a card under the pill */}
        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full mt-2 origin-top rounded-3xl bg-white p-3 shadow-[0_1px_2px_rgba(24,24,27,0.04),0_20px_44px_-12px_rgba(24,24,27,0.22)] ring-1 ring-zinc-900/[0.07] transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none lg:hidden ${
            mobileOpen ? 'visible scale-100 opacity-100' : 'invisible scale-[0.97] opacity-0'
          }`}
        >
          <p className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wider text-zinc-400">Tools</p>
          <ul className="grid gap-0.5 sm:grid-cols-2">
            {TOOLS.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950">
                  <span className={`w-14 shrink-0 rounded-md py-0.5 text-center font-mono text-[10px] font-semibold ring-1 ring-inset ${tool.tone}`}>
                    {tool.badge}
                  </span>
                  {tool.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-1 border-t border-zinc-100 pt-2">
            {[HOME, ...LINKS, { href: '/batch-plus', label: 'Batch+' }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/tools"
            className={`mt-3 flex justify-center rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 sm:hidden ${pressable}`}
          >
            Start converting
          </Link>
        </div>
      </div>
    </header>
  );
}
