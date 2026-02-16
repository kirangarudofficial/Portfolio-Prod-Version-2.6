import type { Metadata } from "next";
import { Bricolage_Grotesque, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Platform Engineering Excellence | Cloud Infrastructure & DevOps Services",
  description: "We deliver production-grade cloud infrastructure, platform engineering, and DevOps automation services. Specializing in AWS, Kubernetes, Terraform, and CI/CD excellence.",
  keywords: ["Platform Engineering", "DevOps Services", "Cloud Infrastructure", "AWS", "Kubernetes", "Terraform", "CI/CD", "Infrastructure as Code"],
  authors: [{ name: "Kiran Garud" }],
  openGraph: {
    title: "Kiran Garud | DevOps & Platform Engineer",
    description: "Senior DevOps & Platform Engineer specializing in AWS, Kubernetes, Terraform, and CI/CD pipeline architecture.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiran Garud | DevOps & Platform Engineer",
    description: "Senior DevOps & Platform Engineer specializing in AWS, Kubernetes, Terraform, and CI/CD pipeline architecture.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${bricolage.variable} ${syne.variable} ${jetbrains.variable} antialiased font-sans`} suppressHydrationWarning>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':true;if(d)document.documentElement.classList.add('dark');}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="1c321026-6c69-48a6-bcf4-df76a028e3eb"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}