export const metadata = {
  title: "Terms of Service — Ruel's Org",
};

export default function TermsPage() {
  return (
    <main className="section">
      <div className="wrap-narrow prose">
        <span className="eyebrow">Legal</span>
        <h1 className="display" style={{ fontSize: 34, marginTop: 10 }}>
          Terms of Service
        </h1>
        <p className="muted" style={{ marginTop: 8 }}>Last updated: August 2026</p>

        <h2>1. The service</h2>
        <p>
          Ruel&rsquo;s Org (&ldquo;the Service&rdquo;) is a cross-channel marketing
          reporting tool operated by Ruel Calajate. The Service is currently
          in active development; some features referenced in the product
          demo are illustrative of planned functionality and may not yet be
          available in production.
        </p>

        <h2>2. Connected accounts</h2>
        <p>
          When you connect a third-party account (such as Google Ads, Meta
          Ads, or Google Analytics 4), you represent that you are authorized
          to grant the Service read-only access to that account&rsquo;s
          reporting data. You may revoke access at any time.
        </p>

        <h2>3. Acceptable use</h2>
        <p>
          You agree not to use the Service to access data you are not
          authorized to view, to attempt to circumvent the read-only nature
          of connected integrations, or to resell raw platform data obtained
          through the Service.
        </p>

        <h2>4. No warranty</h2>
        <p>
          The Service is provided &ldquo;as is&rdquo; during its development
          period, without warranty of any kind, express or implied.
        </p>

        <h2>5. Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:rueldcalajate@gmail.com">rueldcalajate@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
