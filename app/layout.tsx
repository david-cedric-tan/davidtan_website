import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Tan — Software Development & Finance",
  description:
    "David Tan in Sydney. Software development and finance at the University of Sydney, projects and experiences in Sydney and Makati.",
  keywords: [
    "David Tan",
    "Portfolio",
    "3D",
    "Interactive",
    "Developer",
    "Designer",
  ],
  authors: [{ name: "David Tan" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <body className="antialiased">
        {/* Apply the saved theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('dt-theme')==='night')document.documentElement.dataset.theme='night'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
