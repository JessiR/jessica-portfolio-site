import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./project-cards.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jessica Rodgers | WordPress Developer",
  description: "WordPress developer with 16+ years of experience turning designs into fast, easy-to-manage websites.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
          <header className="site-header">
  <Link className="site-name" href="/" aria-label="Jessica Rodgers — Home">
    Jessica Rodgers<span aria-hidden="true">.</span>
  </Link>

  <nav aria-label="Main navigation">
    <Link href="/#work">Work</Link>
    <Link href="/#about">About</Link>
    <Link href="/#contact">Contact</Link>
  </nav>
</header>
        {children}
          <footer className="site-footer">
            <p>Jessica Rodgers · Web Developer & Artist</p>
          </footer>
      </body>
    </html>
  );
}
