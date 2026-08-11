export const metadata = {
  title: "Privacy Policy — Ruel's Org",
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="wrap-narrow prose">
        <span className="eyebrow">Legal</span>
        <h1 className="display" style={{ fontSize: 34, marginTop: 10 }}>
          Privacy Policy
        </h1>
        <p className="muted" style={{ marginTop: 8 }}>Last updated: August 2026</p>

        <h2>Overview</h2>
        <p>
          Ruel&rsquo;s Org (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides a
          cross-channel marketing reporting tool that connects to third-party
          advertising and analytics platforms &mdash; including Google Ads,
          Meta Ads, and Google Analytics 4 &mdash; on behalf of the marketer or
          agency using the product. This policy explains what data we access,
          how it is used, and how it is protected.
        </p>

        <h2>Data we access</h2>
        <p>
          When a user connects a Google Ads account, we request read-only
          access to campaign structure (account, campaign, and ad group
          names and identifiers) and performance metrics (impressions,
          clicks, cost, conversions, and conversion value). We do not request
          access to billing information, payment methods, or the ability to
          modify campaigns.
        </p>

        <h2>How data is used</h2>
        <p>
          Data retrieved through connected accounts is used exclusively to
          generate dashboards and reports for the user who authorized the
          connection, and for any collaborators or clients that user
          explicitly invites into their workspace. We do not sell this data,
          and we do not use it for advertising or any purpose unrelated to
          providing the reporting features of the product.
        </p>

        <h2>Google API Services User Data Policy</h2>
        <p>
          Ruel&rsquo;s Org&rsquo;s use and transfer of information received from
          Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Data obtained through the
          Google Ads API is used solely to display reporting information back
          to the authorizing user and is never shared with third parties or
          used to train generalized AI/ML models.
        </p>

        <h2>Data retention &amp; deletion</h2>
        <p>
          Users may disconnect a Google Ads account at any time from within
          the product, which stops further data collection. Users may
          request deletion of previously synced data by contacting us at{" "}
          <a href="mailto:rueldcalajate@gmail.com">rueldcalajate@gmail.com</a>
          ; requests are processed within 30 days.
        </p>

        <h2>Security</h2>
        <p>
          Access tokens are stored encrypted and are never displayed in full
          within the product interface. Access can be revoked at any time
          both from within Ruel&rsquo;s Org and directly from the user&rsquo;s Google
          Account permissions page.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy or a specific data request can be sent
          to{" "}
          <a href="mailto:rueldcalajate@gmail.com">rueldcalajate@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
