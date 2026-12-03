import type { Metadata } from 'next';
import Link from 'next/link';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'MDTool - Free Online Markdown Converter: MD to PDF, HTML & Word',
  description: 'MDTool is a free online Markdown converter. Turn Markdown into PDF, HTML, and Word (and back) right in your browser. No login, no uploads, no watermarks.',
  alternates: { canonical: 'https://www.mdtool.dev' },
};

const TOOLS = [
  {
    href: '/markdown-editor',
    from: 'MD',
    to: 'EDIT',
    title: 'Online Markdown Editor',
    description: 'Write Markdown with a live preview, then copy or download clean HTML in your browser.',
    badge: null,
  },
  {
    href: '/markdown-to-pdf',
    from: 'MD',
    to: 'PDF',
    title: 'Markdown to PDF',
    description: 'Convert .md files to beautifully formatted PDFs. Supports code highlighting, tables, Mermaid diagrams, and 4 themes.',
    badge: 'Most Popular',
  },
  {
    href: '/markdown-to-html',
    from: 'MD',
    to: 'HTML',
    title: 'Markdown to HTML',
    description: 'Convert Markdown to clean, ready-to-use HTML. Perfect for embedding in websites or email templates.',
    badge: null,
  },
  {
    href: '/markdown-to-word',
    from: 'MD',
    to: 'DOCX',
    title: 'Markdown to Word',
    description: 'Convert Markdown to a real, editable .docx file. Opens in Word, Google Docs, and LibreOffice.',
    badge: null,
  },
  {
    href: '/markdown-to-text',
    from: 'MD',
    to: 'TXT',
    title: 'Markdown to Plain Text',
    description: 'Strip Markdown syntax and get clean, readable plain text. Keeps paragraphs, lists, and table rows.',
    badge: null,
  },
  {
    href: '/html-to-markdown',
    from: 'HTML',
    to: 'MD',
    title: 'HTML to Markdown',
    description: 'Convert HTML to clean Markdown. Supports tables, code blocks, and GitHub Flavored Markdown.',
    badge: null,
  },
  {
    href: '/word-to-markdown',
    from: 'DOCX',
    to: 'MD',
    title: 'Word to Markdown',
    description: 'Convert .docx Word documents to clean Markdown. Headings, tables, and lists convert automatically.',
    badge: null,
  },
  {
    href: '/markdown-table-generator',
    from: 'GRID',
    to: 'MD',
    title: 'Markdown Table Generator',
    description: 'Build tables in a visual grid: column alignment, Excel/CSV paste import, copy as Markdown or HTML.',
    badge: 'New',
  },
];

// The three formats Markdown fans out into - shown in the hero output stack.
const OUTPUTS = [
  { ext: 'PDF', label: 'document.pdf', tint: 'text-rose-300', dot: 'bg-rose-400' },
  { ext: 'HTML', label: 'index.html', tint: 'text-orange-300', dot: 'bg-orange-400' },
  { ext: 'DOCX', label: 'report.docx', tint: 'text-emerald-300', dot: 'bg-emerald-400' },
];

// Output-format colours, shared by the hero buttons and the output stack.
const FORMAT_DOT: Record<string, string> = {
  EDIT: 'bg-blue-400',
  PDF: 'bg-rose-400',
  HTML: 'bg-orange-400',
  DOCX: 'bg-emerald-400',
  TXT: 'bg-zinc-400',
  MD: 'bg-violet-400',
};

export default function HomePage() {
  return (
    <main className="bg-page">
      <StructuredData
        type="website"
        description="Free online developer tools: Markdown to PDF, HTML, Word, and back, all client-side."
      />
      <StructuredData
        type="itemlist"
        name="MDTool Developer Tools"
        items={TOOLS.map((tool) => ({ name: tool.title, url: tool.href, description: tool.description }))}
      />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-page text-zinc-950">
        {/* Graph-paper grid, edge fade and colour wash painted as one static
            background: no mask or blur layers, so scrolling stays cheap. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 75% 65% at 50% 30%, transparent 30%, var(--color-page) 100%)',
              'radial-gradient(ellipse 30rem 11rem at 50% 36rem, rgba(59,130,246,0.12), transparent)',
              'linear-gradient(rgba(24,24,27,0.06) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(24,24,27,0.06) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px',
            backgroundPosition: 'center, center, center top, center top',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono text-xs text-zinc-600 shadow-[0_1px_2px_rgba(24,24,27,0.05)]">
              <span className="text-blue-600">&lt;/&gt;</span>
              Markdown toolkit · runs in your browser
            </span>

            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Turn Markdown into{' '}
              <span className="relative whitespace-nowrap text-blue-600">
                PDF, HTML &amp; Word
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-blue-300"
                >
                  <path
                    className="md-draw"
                    d="M2 9 C 60 3, 140 3, 200 6 S 280 9, 298 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={1}
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-base md:text-lg text-zinc-600 leading-relaxed">
              MDTool converts between Markdown, PDF, HTML, and Word right in your browser,
              with no login, no watermarks, and nothing ever uploaded to a server.
            </p>
          </div>

          {/* Signature: the "convert window" - raw Markdown → rendered output */}
          <div className="mt-10 mx-auto max-w-4xl rounded-2xl bg-white p-1.5 ring-1 ring-zinc-900/[0.06] shadow-[0_30px_60px_-24px_rgba(24,24,27,0.35)] [contain:paint]">
            <div className="rounded-xl bg-[#111215] text-white ring-1 ring-black/40">
              {/* window chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-zinc-400">mdtool: convert</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch">
                {/* Left: raw markdown, real text with syntax tokens */}
                <div className="p-5 font-mono text-[13px] leading-6 text-zinc-300">
                  <div className="mb-3 font-sans text-xs uppercase tracking-wider text-zinc-400">
                    README.md
                  </div>
                  <pre className="whitespace-pre-wrap">
                    <span className="text-sky-300"># Release Notes</span>{'\n\n'}
                    Ship <span className="text-amber-300">**Markdown**</span> anywhere.{'\n\n'}
                    <span className="text-zinc-400">- [x]</span> Tables, code &amp; Mermaid{'\n'}
                    <span className="text-zinc-400">- [ ]</span> No file uploads{'\n\n'}
                    <span className="text-emerald-300">`npx mdtool`</span>
                    <span className="md-caret ml-0.5 inline-block w-[7px] -translate-y-px bg-zinc-300 align-middle" style={{ height: '1.1em' }} />
                  </pre>
                </div>

                {/* Middle: the transform arrow */}
                <div className="flex items-center justify-center border-y md:border-x md:border-y-0 border-white/[0.06] px-4 py-3 md:py-0">
                  <div className="flex items-center gap-2 font-mono text-sm text-zinc-400">
                    <span className="hidden md:inline">convert</span>
                    <span className="md-arrow text-xl text-zinc-300 md:rotate-0 rotate-90">→</span>
                  </div>
                </div>

                {/* Right: rendered output stack */}
                <div className="p-5">
                  <div className="mb-3 font-sans text-xs uppercase tracking-wider text-zinc-400">
                    Output
                  </div>
                  <div className="space-y-2.5">
                    {OUTPUTS.map((out, i) => (
                      <div
                        key={out.ext}
                        className={`md-rise flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 ${out.tint}`}
                        style={{ animationDelay: `${0.15 * i + 0.2}s` }}
                      >
                        <span className="flex items-center gap-2.5 font-mono text-sm text-zinc-200">
                          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${out.dot}`} />
                          {out.label}
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-wide">{out.ext}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA: every converter as an identical button. The tool name stays in
              the link (screen-reader only) so the anchor text is unchanged. */}
          <div className="mt-10 mx-auto flex max-w-5xl flex-wrap justify-center gap-2.5">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                title={tool.title}
                className="group flex basis-[calc(50%-0.3125rem)] items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3 py-3.5 sm:basis-[8.5rem] shadow-[0_1px_0_rgba(24,24,27,0.04),0_2px_6px_-2px_rgba(24,24,27,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_1px_0_rgba(24,24,27,0.04),0_10px_20px_-8px_rgba(24,24,27,0.18)] active:translate-y-0 active:scale-[0.97]"
              >
                <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${FORMAT_DOT[tool.to]}`} />
                <span aria-hidden className="font-mono text-sm">
                  <span className="text-zinc-500">{tool.from}</span>
                  <span className="mx-1.5 inline-block text-zinc-300 transition-[transform,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:text-zinc-900">→</span>
                  <span className="font-semibold text-zinc-900">{tool.to}</span>
                </span>
                <span className="sr-only">{tool.title}</span>
              </Link>
            ))}
          </div>

          {/* trust strip - true facts, not decoration */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-600">
            <span>100% client-side</span>
            <span className="hidden sm:inline text-zinc-300">/</span>
            <a
              href="https://github.github.com/gfm/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-500"
            >
              GitHub Flavored Markdown
            </a>
            <span className="hidden sm:inline text-zinc-300">/</span>
            <span>No login required</span>
          </div>
        </div>
      </section>

      {/* ── Converters ─────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 py-16 md:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">All converters</h2>
          <p className="mt-2 text-gray-600">Eight tools for writing, converting, and organizing Markdown.</p>
        </div>

        <div className="mb-8 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 text-zinc-950 shadow-[0_18px_38px_-30px_rgba(37,99,235,0.35)]">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div>
              <span className="inline-flex rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">Batch+ · lifetime access</span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">More files. One conversion flow.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 sm:text-base">Convert up to 100 files in a batch, depending on the format. Get a separate result for each file and download them together in one ZIP.</p>
              <p className="mt-3 text-xs text-zinc-500">PDF batches support up to 30 files; other format and size limits apply.</p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="text-3xl font-bold tracking-tight">$19 <span className="text-sm font-normal text-zinc-600">one time</span></p>
              <Link href="/batch-plus" className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700">Explore Batch+ <span aria-hidden="true" className="ml-2">→</span></Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-h-[218px] flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)] transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-[0_12px_24px_-16px_rgba(24,24,27,0.3)] active:translate-y-0 active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`inline-flex min-w-14 items-center justify-center rounded-md px-2 py-1 font-mono text-[10px] font-bold tracking-wide ring-1 ring-inset ${
                  tool.to === 'PDF' ? 'bg-rose-50 text-rose-700 ring-rose-200' :
                  tool.to === 'DOCX' ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' :
                  tool.to === 'HTML' ? 'bg-orange-50 text-orange-700 ring-orange-200' :
                  tool.to === 'TXT' ? 'bg-zinc-100 text-zinc-700 ring-zinc-200' :
                  tool.to === 'EDIT' ? 'bg-blue-50 text-blue-700 ring-blue-200' :
                  tool.to === 'MD' ? 'bg-violet-50 text-violet-700 ring-violet-200' :
                  'bg-amber-50 text-amber-700 ring-amber-200'
                }`}>
                  {tool.to === 'GRID' ? 'TABLE' : tool.to}
                </span>
                {tool.badge && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                      tool.badge === 'New'
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/15'
                        : 'bg-blue-50 text-blue-700 ring-blue-600/15'
                    }`}
                  >
                    {tool.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950 group-hover:text-zinc-700">{tool.title}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-zinc-600">{tool.description}</p>

              <span className="mt-4 inline-block text-sm font-semibold text-zinc-900 group-hover:text-zinc-700">
                Open tool →
              </span>
            </Link>
          ))}
        </div>

      </section>

      {/* ── Why MDTool ─────────────────────────────────────── */}
      <section className="border-t border-gray-200/70 bg-page-soft px-4 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Why MDTool?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🔒', title: 'Private by default', desc: 'Files never leave your device. Every conversion runs 100% client-side in your browser.' },
              { icon: '⚡', title: 'Instant results', desc: 'No server round-trips. Conversion happens in milliseconds: paste, convert, download.' },
              { icon: '🆓', title: 'Free tools', desc: 'Convert individual files without watermarks or signup. Explore Batch+ for larger batches.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <div className="mb-3 text-2xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
