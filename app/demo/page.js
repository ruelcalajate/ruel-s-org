export const metadata = {
  title: "Live product demo — Ruel's Org",
  description:
    "An interactive, fully clickable prototype of the Ruel's Org reporting workspace, populated with sample data.",
};

export default function DemoPage() {
  return (
    <main className="section">
      <div className="wrap prose">
        <span className="eyebrow">Live demo</span>
        <h1 className="display" style={{ fontSize: 34, marginTop: 10 }}>
          Explore the product
        </h1>
        <p style={{ fontSize: 15.5, color: "var(--text-secondary)", marginTop: 10, maxWidth: 640 }}>
          This is the actual front-end of Ruel&rsquo;s Org, running against
          sample data for a fictional agency and four fictional clients. Click
          around &mdash; try Connectors, Accounts, Dashboards, and the field
          mapping tools in the left sidebar. Nothing here touches a real
          Google, Meta, or Analytics account.
        </p>

        <div className="demo-frame-wrap">
          <div className="demo-frame-bar">
            <span className="dots">
              <span></span><span></span><span></span>
            </span>
            app.ruelsorg.example &mdash; sample workspace
          </div>
          <iframe src="/demo/index.html" title="Ruel's Org product demo" />
        </div>

        <p style={{ marginTop: 16 }}>
          <a href="/demo/index.html" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Open full screen in a new tab &rarr;
          </a>
        </p>

        <div className="callout" style={{ marginTop: 32 }}>
          Looking for the Google Ads API details specifically? See{" "}
          <a href="/product">how the API is used</a> for the exact scopes,
          data handled, and current access status.
        </div>
      </div>
    </main>
  );
}
