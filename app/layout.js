import "./globals.css";

const siteUrl = "https://marino-costa-shows.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Marino Costa — Show Sertanejo Ao Vivo para Bares, Festas e Eventos",
    template: "%s | Marino Costa Shows",
  },
  description:
    "Site oficial de Marino Costa: show sertanejo ao vivo em bares, festas e eventos. A música chega onde você está. Feito com carinho por David Xavier — XD Plans.",
  keywords: [
    "Marino Costa",
    "show sertanejo",
    "sertanejo ao vivo",
    "músico para bares",
    "show ao vivo",
    "música para eventos",
    "contratar músico",
    "Marino Costa Shows",
  ],
  authors: [{ name: "David Xavier — XD Plans", url: "https://xdplans.com.br" }],
  creator: "XD Plans",
  publisher: "XD Plans",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Marino Costa Shows",
    title: "Marino Costa — A música chega onde você está",
    description:
      "Show sertanejo ao vivo em bares, festas e eventos. Conheça Marino Costa, a produção e como contratar.",
    images: [
      {
        url: "/images/og-marino-costa.jpg",
        width: 1200,
        height: 630,
        alt: "Quadrinhos de David, Avix e Marino Costa apresentando o músico freelance para shows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marino Costa — A música chega onde você está",
    description: "Show sertanejo ao vivo em bares, festas e eventos.",
    images: ["/images/og-marino-costa.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
