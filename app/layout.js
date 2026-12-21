import "./globals.css";

export const metadata = {
  title: "Kanza Lbasri | Cybersecurity",
  description: "Cybersecurity student portfolio: SOC, vulnerability assessment and Python projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
