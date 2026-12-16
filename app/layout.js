javascript
import "./globals.css";

export const metadata = {
  title: "NorthSky Reviews | Technology Deals",
  description:
    "Discover VPNs, travel technology, software and online tools. Explore reviews, comparisons and affiliate deals from NorthSky Reviews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
