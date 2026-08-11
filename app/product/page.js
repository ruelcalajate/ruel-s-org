export const metadata = {
  title: "Product & Google Ads API use case — Ruel's Org",
  description:
    "How Ruel's Org uses the Google Ads API: what data is read, what scopes are requested, and how it is stored and displayed.",
};

export default function ProductPage() {
  return (
    <main className="section">
      <div className="wrap-narrow prose">
        <span className="eyebrow">Product &amp; API use case</span>
        <h1 className="display" style={{ fontSize: 34, marginTop: 10 }}>
          How Ruel&rsquo;s Org uses the Google Ads API
        </h1>
        <p style={{ fontSize: 15.5, color: "var(--text-secondary)", marginTop: 14 }}>
          This page describes, in plain terms, what Ruel&rsquo;s Org is, who it is
          for, and exactly what it does with Google Ads data. It is written for
          reviewers and users alike.
        </p>

        <h2>Who this is for</h2>
        <p>
          Ruel&rsquo;s Org is built for freelance marketers and small marketing
          agencies who manage Google Ads campaigns on behalf of a handful of
          clients. Instead of logging into each client&rsquo;s Google Ads account
          separately to check performance, the marketer connects each client
          once and gets a unified view.
        </p>

        <h2>What the Google Ads API is used for</h2>
        <p>Specifically, Ruel&rsquo;s Org uses the Google Ads API to:</p>
        <ul>
          <li>Read the list of campaigns, ad groups, and accounts a user has authorized access to.</li>
          <li>Read performance metrics &mdash; impressions, clicks, cost, conversions, and conversion value &mdash; at the campaign and account level, for a date range the user selects.</li>
          <li>Refresh that data on a schedule (e.g. daily) so dashboards stay current without the user manually re-exporting reports.</li>
          <li>Display the data alongside Meta Ads and GA4 metrics in a single cross-channel dashboard, and let the user export or share a client-facing report.</li>
        </ul>

        <h2>What it does not do</h2>
        <p>Ruel&rsquo;s Org does not request or use the Google Ads API to:</p>
        <ul>
          <li>Create, edit, pause, or delete campaigns, ad groups, ads, or bids.</li>
          <li>Change budgets, billing, or payment information.</li>
          <li>Upload offline conversions or audience lists (this is a planned future feature, clearly marked &ldquo;Coming soon&rdquo; in the product and not part of the current request).</li>
        </ul>
        <p>
          In short: the integration is <strong>read-only reporting</strong>, scoped
          to campaign structure and performance metrics.
        </p>

        <h2>Authorization flow</h2>
        <p>
          Each client account is connected individually through Google&rsquo;s own
          OAuth consent screen. The marketer never enters a client&rsquo;s Google
          credentials into Ruel&rsquo;s Org directly &mdash; access is granted by the
          client (or the marketer, if they manage the account themselves)
          through Google&rsquo;s standard consent flow, and can be revoked at any
          time from the user&rsquo;s Google Account settings.
        </p>

        <h2>Data storage &amp; retention</h2>
        <table className="spec">
          <thead>
            <tr>
              <th>Question</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>What is stored</td>
              <td>Aggregated campaign performance metrics (spend, clicks, conversions) and account/campaign names.</td>
            </tr>
            <tr>
              <td>What is not stored</td>
              <td>Billing details, payment methods, or Google account credentials.</td>
            </tr>
            <tr>
              <td>Who can see a client&rsquo;s data</td>
              <td>Only the marketer/agency workspace that connected the account, and any client user they explicitly invite.</td>
            </tr>
            <tr>
              <td>Is data sold or shared</td>
              <td>No. Data is used solely to render the connecting user&rsquo;s own dashboards.</td>
            </tr>
          </tbody>
        </table>
        <p>
          See the full <a href="/privacy">privacy policy</a> for details on
          compliance with the Google API Services User Data Policy, including
          the Limited Use requirements.
        </p>

        <h2>Current status</h2>
        <p>
          <span className="badge-status">In development &mdash; test accounts only</span>
        </p>
        <p style={{ marginTop: 10 }}>
          The product demo linked below is fully functional against sample
          data. Google Ads connectivity is currently exercised against
          Google&rsquo;s test accounts while production API access is pending
          approval. No real advertiser data is accessed until that access is
          granted.
        </p>
        <p>
          <a href="/demo" className="btn btn-primary" style={{ marginTop: 8 }}>
            Open the interactive product demo
          </a>
        </p>
      </div>
    </main>
  );
}
