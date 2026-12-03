'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

export default function CheckoutForm() {
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect merchant checkout here. Access must follow a verified payment
    // session; never grant it from client state.
    setError('Secure payment could not be started. Please try again later.');
  }

  return <form onSubmit={handleSubmit} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
    <h2 className="text-lg font-bold">Contact details</h2>
    <p className="mt-1 text-sm leading-6 text-zinc-600">Your receipt and access details will be sent to this email.</p>
    <div className="mt-6 grid gap-5">
      <label className="block text-sm font-semibold text-zinc-800">Email address
        <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" onChange={() => setError('')} className="mt-2 block h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 font-normal text-zinc-950 outline-none placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
      <label className="block text-sm font-semibold text-zinc-800">Full name
        <input name="name" type="text" autoComplete="name" required placeholder="Your name" onChange={() => setError('')} className="mt-2 block h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 font-normal text-zinc-950 outline-none placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
    </div>
    <div className="mt-8 border-t border-zinc-200 pt-7">
      <h2 className="text-lg font-bold">Payment</h2>
      <p className="mt-1 text-sm text-zinc-600">Pay securely by card.</p>
      <div id="batch-plus-payment-method" className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-5 text-sm text-zinc-500" aria-label="Secure card payment area">Secure card payment</div>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-zinc-600">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-blue-600" />
        <span>I agree to the <Link href="/terms" className="font-semibold text-blue-700 underline underline-offset-2">Terms and Conditions</Link> and <Link href="/refund-policy" className="font-semibold text-blue-700 underline underline-offset-2">Refund Policy</Link>.</span>
      </label>
      {error && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <button type="submit" className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white hover:bg-zinc-800">Pay $19.00</button>
      <p className="mt-3 text-center text-xs leading-5 text-zinc-500">One-time payment · Lifetime access</p>
    </div>
  </form>;
}
