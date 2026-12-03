import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutForm from './CheckoutForm';

export const metadata: Metadata = { title: 'Batch+ checkout', description: 'Get lifetime access to larger document batches with Batch+.' };

export default function BatchPlusCheckoutPage() {
  return <main className="min-h-screen bg-page px-4 pb-20 pt-10 text-zinc-950">
    <div className="mx-auto max-w-5xl">
      <Link href="/batch-plus" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">← Back to Batch+</Link>
      <div className="mt-8">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Batch+ checkout</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Complete your purchase</h1>
        <p className="mt-2 text-sm text-zinc-600">One payment for lifetime access to larger batches.</p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
        <CheckoutForm />
        <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7">
          <h2 className="text-lg font-bold">Order summary</h2>
          <div className="mt-5 flex items-start justify-between gap-4 border-b border-zinc-200 pb-5">
            <div><p className="font-semibold">Batch+ lifetime access</p><p className="mt-1 text-sm leading-6 text-zinc-600">Larger batches across all six conversion types</p></div>
            <span className="font-semibold">$19.00</span>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm"><span>Subtotal</span><span>$19.00</span></div>
          <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-5 text-lg font-bold"><span>Total</span><span>$19.00</span></div>
          <p className="mt-5 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">One-time purchase. No recurring charges.</p>
          <Link href="/tools" className="mt-5 inline-flex text-sm font-medium text-zinc-600 underline underline-offset-4 hover:text-zinc-950">Continue with a free converter instead</Link>
        </aside>
      </div>
    </div>
  </main>;
}
