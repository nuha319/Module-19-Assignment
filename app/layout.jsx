import "./globals.css";

export const metadata = {
  title: "BlogVista | Read. Learn. Grow.",
  description: "Explore ideas, useful guides, technology, lifestyle and more on BlogVista.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
