import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
   title: "Body Spirit Mind - Integrated Healing Intervention",
   description:
      "The first fully integrated healing intervention combining therapy, yoga, and mindfulness for sustainable transformation.",
   generator: "v0.app",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <head>
            <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
         </head>
         <body>
            <div className="mx-auto max-w-5xl px-6">
               <header className="flex items-center justify-between py-6">
                  <a href="/" className="text-lg font-semibold tracking-tight text-neutral-900">
                     Body Spirit Mind
                  </a>
                  <nav className="text-sm text-neutral-700">
                     <ul className="flex items-center gap-4">
                     <li>
                        <a className="hover:underline" href="/about">
                           About
                        </a>
                     </li>
                     <li>
                        <a className="hover:underline" href="/founder">
                           Founder
                        </a>
                     </li>
                        <li>
                           <a className="hover:underline" href="/approach">
                              Approach
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/programs">
                              Programs
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/resources">
                              Resources
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/testimonials-brochure">
                              Testimonials / Brochure
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/professionals">
                              For Professionals
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/faq">
                              FAQ
                           </a>
                        </li>
                        <li>
                           <a className="hover:underline" href="/contact">
                              Contact
                           </a>
                        </li>
                     </ul>
                  </nav>
               </header>
            </div>
            {children}
         </body>
      </html>
   );
}
