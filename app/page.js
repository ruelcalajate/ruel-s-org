import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <span className="eyebrow">Marketing data platform</span>
          <h1 className="display">
            One reporting workspace for every ad account you manage.
          </h1>
          <p className="lede">
            Ruel&rsquo;s Org connects Google Ads, Meta Ads, and Google Analytics 4 for
            freelance marketers and small agencies, then turns them into a single
            set of client-ready dashboards &mdash; no more copy-pasting numbers
            between spreadsheets every Monday morning.
          </p>
          <div className="cta-row">
            <Link href="/demo" className="btn btn-primary">
              See the live demo
            </Link>
            <Link href="/product" className="btn btn-secondary">
              How the Google Ads API is used
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="callout">
            <strong>Status:</strong> Ruel&rsquo;s Org is in active development. The
            product below is a fully interactive prototype built with sample
            data so you can evaluate the workflow end-to-end. Google Ads
            connectivity currently runs against Google&rsquo;s test accounts while
            our production API access is under review.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">The problem</h2>
          <p className="lede" style={{ fontSize: 15 }}>
            Freelancers and small agencies juggle a handful of client accounts
            across Google Ads, Meta Ads, and GA4. Every reporting cycle means
            logging into each platform separately, exporting CSVs, and rebuilding
            the same spend/conversion summary by hand.
          </p>
          <div className="grid-3">
            <div className="card">
              <h3>Scattered platforms</h3>
              <p>Campaign performance lives in three or more separate logins with different metric definitions.</p>
            </div>
            <div className="card">
              <h3>Manual reporting</h3>
              <p>Hours spent every week rebuilding the same spreadsheet instead of advising clients.</p>
            </div>
            <div className="card">
              <h3>Inconsistent numbers</h3>
              <p>Clicks, conversions, and cost are named and calculated differently on every platform.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">What Ruel&rsquo;s Org does</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-body">
                <h4>Connect</h4>
                <p>Authorize read-only access to a client&rsquo;s Google Ads, Meta Ads, and GA4 accounts through each platform&rsquo;s own OAuth consent screen.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-body">
                <h4>Map</h4>
                <p>Campaign, spend, and conversion fields from every platform are normalized into one canonical schema, so &ldquo;clicks&rdquo; means the same thing everywhere.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-body">
                <h4>Report</h4>
                <p>Cross-channel dashboards and client-ready exports are generated automatically and refresh on a schedule.</p>
              </div>
            </div>
          </div>
          <div className="cta-row">
            <Link href="/demo" className="btn btn-secondary">
              Walk through the product &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
