import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import Header from "@/components/Header";
import Messenger from "@/components/Messenger";
import { origin, pages, route, social } from "@/components/site";
export const metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/logos/logo.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <footer>
          <div className="shell foot">
            <div>
              <Link className="brand" href="/">
                Next<span>Solve</span>
              </Link>
              <p>© {new Date().getFullYear()} NextSolve Studio Vision</p>
            </div>
            <div>
              {Object.entries(pages)
                .slice(1)
                .map(([key, [name]]) => (
                  <Link key={key} href={route(key)}>
                    {name}
                  </Link>
                ))}
            </div>
            <div>
              {Object.entries(social).map(([k, v]) => (
                <a key={k} href={v}>
                  {k} ↗
                </a>
              ))}
            </div>
          </div>
        </footer>
        <Messenger />
        <Analytics />
      </body>
    </html>
  );
}
