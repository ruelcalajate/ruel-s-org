export const metadata = {
  title: "About — Ruel's Org",
  description: "About Ruel's Org and how to get in touch.",
};

export default function AboutPage() {
  return (
    <main className="section">
      <div className="wrap-narrow prose">
        <span className="eyebrow">About</span>
        <h1 className="display" style={{ fontSize: 34, marginTop: 10 }}>
          About Ruel&rsquo;s Org
        </h1>
        <p style={{ fontSize: 15.5, color: "var(--text-secondary)", marginTop: 14 }}>
          Ruel&rsquo;s Org is an independent software project built by Ruel
          Calajate to solve a problem faced first-hand: reporting on ad
          performance across multiple platforms for a handful of clients
          shouldn&rsquo;t require rebuilding the same spreadsheet every week.
        </p>

        <h2>Who&rsquo;s behind it</h2>
        <p>
          The product is designed, built, and maintained by a single
          developer. That keeps the scope deliberately narrow: connect a
          small number of well-supported ad platforms, and do cross-channel
          reporting well, rather than trying to do everything.
        </p>

        <h2>Contact</h2>
        <p>
          For questions about this project, the Google Ads API integration
          described on the <a href="/product">product page</a>, or data
          requests referenced in the <a href="/privacy">privacy policy</a>,
          reach out at{" "}
          <a href="mailto:rueldcalajate@gmail.com">rueldcalajate@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
