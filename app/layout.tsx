import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My E-Store",
  description: "Basic Flipkart-style E-Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="logo">My E-Store</div>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
        <main>{children}</main>
        <footer className="footer">
          <p>© 2026 My E-Store | Author: Raushan Kumar</p>
        </footer>
      </body>
    </html>
  );
}
