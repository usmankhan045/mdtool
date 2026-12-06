import type { Metadata } from 'next';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MDTool handles your data: local document conversion, analytics, advertising, support, and planned Batch+ payments.',
  alternates: {
    canonical: 'https://www.mdtool.dev/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <StructuredData
        type="breadcrumb"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy' },
        ]}
      />

      <main className="min-h-screen bg-page">
        <section className="bg-page-soft border-b border-zinc-200/70 px-4 py-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-2">Privacy Policy</h1>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 py-10 prose prose-zinc">
          <h2>Your documents</h2>
          <p>
            MDTool&apos;s conversion tools (Markdown to PDF, Markdown to HTML, Markdown to Word, HTML to
            Markdown, Word to Markdown) run entirely in your browser. The text or file you paste or upload
            is processed locally on your device using JavaScript and is never uploaded to, or stored on, an
            MDTool server. We have no record of, and no access to, the content you convert. In the single-file
            PDF converter, images linked from remote websites may be fetched by your browser.
          </p>

          <h2>Information we do collect</h2>
          <p>MDTool does not require an account, so we don&apos;t collect names, emails, or passwords to use the tools. We do use:</p>
          <ul>
            <li>
              <strong>Analytics (Google Analytics):</strong> standard, aggregated usage data, such as pages visited,
              approximate location (country/city level), and device/browser type, to understand how the site is
              used. This does not include the content of anything you convert.
            </li>
            <li>
              <strong>Advertising (Google AdSense):</strong> MDTool is, or may in the future be, supported by
              display ads served through Google AdSense. Google and its partners may use cookies and similar
              technologies to serve and measure ads, which can include personalized advertising based on your
              browsing activity. You can opt out of personalized advertising via{' '}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>{' '}
              or industry tools like the{' '}
              <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer">DAA opt-out page</a>.
            </li>
          </ul>

          <h2>Support requests</h2>
          <p>When you email us, we receive your email address and the information you include. We use it to respond, troubleshoot, or follow up on your request. Please avoid sending sensitive documents or card details.</p>

          <h2>Batch+ purchases</h2>
          <p>Batch+ checkout is coming soon. When it launches, Paddle will handle checkout as merchant of record and collect the contact, billing, and payment details needed for the transaction. MDTool may receive your purchase email, transaction reference, and payment or refund status to provide access and support. Full card details are handled by Paddle.</p>
          <p>See <a href="https://www.paddle.com/legal/privacy">Paddle’s Privacy Policy</a> for details about its handling of buyer information.</p>

          <h2>Cookies</h2>
          <p>
            Cookies on MDTool come from the analytics and advertising providers above, not from MDTool
            itself. You can block or delete cookies in your browser settings at any time; doing so does not
            affect the core conversion functionality, since it doesn&apos;t depend on cookies.
          </p>

          <h2>Third parties</h2>
          <p>
            MDTool does not sell your document content. The analytics and advertising providers described above
            receive the information needed to provide those services.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If this policy changes, this page will be updated accordingly. Material
            changes will be reflected directly on this page.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions or requests about your personal information, email <a href="mailto:info@mdtool.dev">info@mdtool.dev</a>. MDTool is operated by Muhammad Usman, trading as MD Tool.
          </p>
        </section>
      </main>
    </>
  );
}
