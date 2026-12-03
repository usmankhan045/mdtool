import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms for using MDTool and Batch+.',
  alternates: { canonical: 'https://www.mdtool.dev/terms' },
};

export default function TermsPage() {
  return <main className="min-h-screen bg-page px-4 pb-20 pt-12 text-zinc-900">
    <article className="prose prose-zinc mx-auto max-w-3xl">
      <h1>Terms and Conditions</h1>
      <p>These terms apply to MDTool, the browser-based document conversion website at mdtool.dev. The service is operated by Muhammad Usman, trading as MD Tool, as an individual seller. Questions about these terms can be sent to <a href="mailto:info@mdtool.dev">info@mdtool.dev</a>.</p>
      <h2>Using MDTool</h2>
      <p>You may use the free conversion tools for documents you own or are authorized to process. You are responsible for checking the resulting files before relying on or distributing them. The tools run in your browser; document contents are not uploaded to an MDTool server.</p>
      <h2>Batch+</h2>
      <p>Batch+ is a one-time $19 purchase for lifetime access to larger batches across the six supported conversion types. “Lifetime” means the lifetime of the Batch+ service, subject to these terms and applicable law; it is not a recurring subscription. The maximum number of files per batch depends on the format: 30 for Markdown to PDF, 50 for Word-related conversions, and up to 100 for supported text or HTML conversions. Per-file and total-size limits also apply and will be shown before file selection.</p>
      <p>Access is for the purchaser and is not transferable. MDTool may update conversion formats, limits, or implementation to maintain the service. Material changes to a purchased benefit will be communicated where practical.</p>
      <h2>Payments and refunds</h2>
      <p>Purchases made through Paddle are sold and billed by Paddle as merchant of record. Paddle&apos;s <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noopener noreferrer">Buyer Terms</a> govern the payment transaction. See our <Link href="/refund-policy">Refund Policy</Link> for refund requests and applicable rights.</p>
      <h2>Availability and responsibility</h2>
      <p>MDTool is provided as available. Browser compatibility, document complexity, and file limits can affect output. Nothing in these terms excludes rights or remedies that cannot legally be excluded.</p>
      <h2>Privacy and contact</h2>
      <p>See our <Link href="/privacy">Privacy Policy</Link> for how we handle site and purchase information. For product or access help, visit <Link href="/support">Support</Link> or <Link href="/contact">Contact</Link>.</p>
    </article>
  </main>;
}
