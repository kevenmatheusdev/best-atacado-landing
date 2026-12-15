import type { Metadata } from "next";
import { Sora, Manrope, Montserrat, Caveat } from "next/font/google";
import Script from "next/script";
import { site } from "@/config/site";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Best Atacado — Fornecedor de Camisas de Time Tailandesas 1.1 no Atacado",
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: "Best Atacado — Camisas de Time Tailandesas 1.1 no Atacado",
    description: site.description,
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/images/img-gqwB6k2.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/img-gqwB6k2.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { metaPixelId, ga4Id } = site.tracking;
  return (
    <html lang="pt-BR" className={`${sora.variable} ${manrope.variable} ${montserrat.variable} ${caveat.variable} antialiased`}>
      <body className="bg-ink text-cream font-body">
        {children}
        {ga4Id && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${ga4Id}');
              `}
            </Script>
          </>
        )}
        {metaPixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
