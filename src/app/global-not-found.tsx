import type { Metadata } from "next";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: `404 | ${site.name}`, robots: { index: false } };

/** Bilingual, because an unknown address does not tell us the visitor's language. */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVariables}>
      <body className="bg-ocean text-ivory">
        <main className="shell relative flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-14">
          <span aria-hidden className="wave-mark absolute -top-10 -right-20 size-120 opacity-[0.08]" />
          <h1 className="display-xl max-w-[12ch]">Esta ola ya pasó</h1>
          <p className="lead mt-6 text-sand">La página que buscas no existe o cambió de lugar.</p>
          <p lang="en" className="mt-1 text-sand">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- leaves this standalone document */}
            <a href="/" className="text-link">
              Volver al inicio
            </a>
            <a href="/en" lang="en" className="text-link">
              Back to the homepage
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
