import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'How refunds work for a Batch+ purchase.',
  alternates: { canonical: 'https://www.mdtool.dev/refund-policy' },
};

export default function RefundPolicyPage() {
  return <main className="min-h-screen bg-page px-4 pb-20 pt-12 text-zinc-900">
    <article className="prose prose-zinc mx-auto max-w-3xl">
      <h1>Refund Policy</h1>
      <p>Batch+ is a $19 one-time digital purchase offered by Muhammad Usman, trading as MD Tool. We offer a full refund when you request one within 3 calendar days of purchase, including if you have used Batch+. This promise is in addition to any rights you have under applicable law.</p>
      <h2>Request a refund</h2>
      <p>Email <a href="mailto:info@mdtool.dev">info@mdtool.dev</a> within 3 calendar days of purchase, or use the support link in your Paddle receipt. Include the email used for the purchase and your transaction details. Paddle is the merchant of record and processes refunds to the original payment method where possible. You can also request a refund directly at <a href="https://paddle.net" target="_blank" rel="noopener noreferrer">paddle.net</a>. Paddle&apos;s <a href="https://www.paddle.com/legal/refund-policy" target="_blank" rel="noopener noreferrer">Refund Policy</a> describes additional rights and how Paddle handles requests.</p>
      <h2>Problems with Batch+</h2>
      <p>If a feature does not work as described or you cannot access a purchase, please <Link href="/contact">contact MDTool</Link> so we can investigate. You may also contact Paddle through your receipt or paddle.net. If a purchase is refunded, access to Batch+ ends.</p>
      <p>For general product terms, see <Link href="/terms">Terms and Conditions</Link>.</p>
    </article>
  </main>;
}
