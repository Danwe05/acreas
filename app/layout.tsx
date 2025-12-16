import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";

// Import global styles
import "./globals.css";
import TopBar from "@/components/TopBar";
import NavBar from "@/components/NavBar";
import { Footer } from "@/components/Footer";

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "A-Creas - Construction Company",
  description: "Professional Construction Company Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Template Stylesheet - Must be in public/css/ */}
        <link href="/css/style.css" rel="stylesheet" />

        {/* Bootstrap CSS */}
        <link
          rel="stylesheet"
          href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css"
          crossOrigin="anonymous"
        />

        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css"
          crossOrigin="anonymous"
        />

        {/* Local CSS Libraries */}
        <link href="/lib/flaticon/font/flaticon.css" rel="stylesheet" />
        <link href="/lib/animate/animate.min.css" rel="stylesheet" />
        <link href="/lib/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet" />
        <link href="/lib/lightbox/css/lightbox.min.css" rel="stylesheet" />
        <link href="/lib/slick/slick.css" rel="stylesheet" />
        <link href="/lib/slick/slick-theme.css" rel="stylesheet" />
      </head>

      <body className={poppins.variable}>
        <div className="wrapper">
          <TopBar />
          <NavBar />
          {children}
          <Footer />
        </div>

        {/* jQuery - Load first */}
        <Script
          src="https://code.jquery.com/jquery-3.4.1.min.js"
          strategy="beforeInteractive"
          crossOrigin="anonymous"
        />

        {/* Bootstrap Bundle */}
        <Script
          src="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />

        {/* Local JavaScript Libraries */}
        <Script src="/lib/easing/easing.min.js" strategy="lazyOnload" />
        <Script src="/lib/wow/wow.min.js" strategy="lazyOnload" />
        <Script src="/lib/owlcarousel/owl.carousel.min.js" strategy="lazyOnload" />
        <Script src="/lib/isotope/isotope.pkgd.min.js" strategy="lazyOnload" />
        <Script src="/lib/lightbox/js/lightbox.min.js" strategy="lazyOnload" />
        <Script src="/lib/waypoints/waypoints.min.js" strategy="lazyOnload" />
        <Script src="/lib/counterup/counterup.min.js" strategy="lazyOnload" />
        <Script src="/lib/slick/slick.min.js" strategy="lazyOnload" />

        {/* Contact & Template Scripts */}
        <Script src="/mail/jqBootstrapValidation.min.js" strategy="lazyOnload" />
        <Script src="/js/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}