import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata = {
  title: "Ruel's Org — Cross-channel marketing reporting",
  description:
    "Ruel's Org unifies Google Ads, Meta Ads, and Google Analytics 4 data into one reporting workspace for agencies and freelance marketers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
