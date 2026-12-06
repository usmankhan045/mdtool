import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pricing | MDTool',
  description: 'Compare MDTool’s free conversion tools and the upcoming Batch+ plan, priced at $19 USD one time.',
  alternates: { canonical: 'https://www.mdtool.dev/pricing' },
};

const benefits = [
  ['More files per batch', 'Convert up to 30 Markdown files to PDF, 50 Word files, or 100 text and HTML files, depending on the format.'],
  ['One ZIP download', 'Keep a separate result for each document and collect completed files together.'],
  ['Private processing', 'Your documents are converted in your browser. Document contents stay on your device.'],
];

const limits = [
  ['Markdown to PDF', '30'],
  ['Markdown to Word', '50'],
  ['Markdown to HTML', '100'],
  ['Markdown to plain text', '100'],
  ['HTML to Markdown', '100'],
  ['Word to Markdown', '50'],
];

export default function PricingPage() {
  return <main className="min-h-screen bg-page px-4 pb-20 pt-12 text-zinc-950">
    <div className="mx-auto max-w-5xl">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">MDTool pricing</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">Convert documents with the free browser-based tools today. Batch+ will add larger batches and ZIP downloads.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Batch+</span>
          <h2 className="mt-5 text-2xl font-bold tracking-tight">What Batch+ includes</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">Built for the moment your document set grows beyond a single file. Pick a format once, convert locally, and download the results together.</p>
          <div className="mt-8 grid gap-3">
            {benefits.map(([title, detail]) => <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600">{detail}</p>
            </div>)}
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <h2 className="border-b border-zinc-200 px-5 py-4 font-semibold">Files per Batch+ conversion</h2>
            <div className="grid sm:grid-cols-2">
              {limits.map(([format, count]) => <div key={format} className="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3 text-sm last:border-b-0 sm:even:border-l">
                <span className="text-zinc-600">{format}</span><strong className="whitespace-nowrap">Up to {count}</strong>
              </div>)}
            </div>
            <p className="px-5 py-4 text-xs leading-5 text-zinc-500">Per-file and combined size limits also apply. Select individual files of one input format; folder uploads are not supported.</p>
          </div>
        </div>
        <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-[0_16px_45px_-30px_rgba(24,24,27,0.35)] sm:p-8">
          <h2 className="text-lg font-semibold">Batch+ <span className="ml-2 text-sm font-medium text-blue-700">Coming soon</span></h2>
          <p className="mt-3 text-4xl font-bold tracking-tight">$19 USD</p>
          <p className="mt-2 text-sm text-zinc-600">One-time payment for the lifetime of the Batch+ service. No recurring charges.</p>
          <p className="mt-4 text-sm leading-6 text-zinc-600">Checkout will open when Batch+ launches.</p>
          <div className="mt-6 border-t border-zinc-200 pt-5">
            <h2 className="text-lg font-semibold">Free <span className="ml-2 text-sm font-medium text-zinc-600">$0</span></h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">Convert individual files in your browser without signing up.</p>
            <Link href="/tools" className="mt-3 inline-flex text-sm font-semibold underline underline-offset-4">Browse free tools</Link>
          </div>
        </aside>
      </div>
      <nav aria-label="Purchase policies" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium underline underline-offset-4">
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/refund-policy">Refund Policy</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  </main>;
}
