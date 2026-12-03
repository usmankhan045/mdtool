import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Batch+ | Larger document batches',
  description: 'Explore Batch+ for larger private document conversion batches with one-time lifetime access.',
};

const benefits = [
  ['More files per batch', 'Convert up to 30 Markdown files to PDF, 50 Word files, or 100 text and HTML files, depending on the format.'],
  ['One ZIP download', 'Keep a separate result for each document and collect completed files together.'],
  ['Private processing', 'Your documents are converted in your browser. No account or upload is needed.'],
];

const limits = [
  ['Markdown to PDF', '30'],
  ['Markdown to Word', '50'],
  ['Markdown to HTML', '100'],
  ['Markdown to plain text', '100'],
  ['HTML to Markdown', '100'],
  ['Word to Markdown', '50'],
];

export default function BatchPlusPage() {
  return <main className="min-h-screen bg-page px-4 pb-20 pt-12 text-zinc-950">
    <div className="mx-auto max-w-5xl">
      <Link href="/tools" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">← Back to tools</Link>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Batch+</span>
          <h1 className="mt-5 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">More files, one simple workflow.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">Built for the moment your document set grows beyond a single file. Pick a format once, convert locally, and download the results together.</p>
          <div className="mt-8 grid gap-3">
            {benefits.map(([title, detail]) => <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm leading-6 text-zinc-600">{detail}</p>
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
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Lifetime access</p>
          <div className="mt-3 flex items-baseline gap-2"><span className="text-5xl font-bold tracking-tight">$19</span><span className="text-sm text-zinc-500">one time</span></div>
          <p className="mt-4 text-sm leading-6 text-zinc-600">Unlock larger batches across all six conversion types. Format and file size limits still apply.</p>
          <Link href="/batch-plus/checkout" className="mt-7 flex min-h-12 items-center justify-center rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white hover:bg-zinc-700">Get Batch+ →</Link>
          <div className="mt-6 border-t border-zinc-200 pt-5 text-sm text-zinc-600">Need to convert now? <Link href="/tools" className="font-semibold text-zinc-950 underline underline-offset-4">Use a free converter</Link> for individual files.</div>
        </aside>
      </div>
    </div>
  </main>;
}
