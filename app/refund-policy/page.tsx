import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund Policy | Coming soon',
  description: 'The Batch+ refund policy will be available when purchases launch.',
};

export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-page px-4 pb-20 pt-12 text-zinc-950">
      <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10">
        <p className="text-sm font-semibold text-blue-700">Refund Policy</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Coming soon</h1>
        <p className="mt-4 text-zinc-600">The Batch+ refund policy will be available when purchases launch.</p>
        <Link href="/tools" className="mt-6 inline-flex font-semibold underline underline-offset-4">Browse free tools</Link>
      </div>
    </main>
  );
}
