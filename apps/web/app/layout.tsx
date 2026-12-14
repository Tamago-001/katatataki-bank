import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "肩叩き銀行 | KATATATAKI BANK",
  description: "シリアル番号とパスコードで管理するデジタル肩たたき券システム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-amber-50/60 text-stone-800 antialiased">
        <header className="border-b border-amber-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-600 text-lg font-bold text-white shadow-sm">
                肩
              </span>
              <div>
                <p className="text-base font-bold tracking-wider text-stone-900">肩叩き銀行</p>
                <p className="text-[10px] font-semibold tracking-widest text-amber-700">
                  KATATATAKI BANK
                </p>
              </div>
            </Link>
            <nav className="flex gap-2 text-sm font-medium">
              <Link
                href="/create"
                className="rounded-lg px-3 py-1.5 text-stone-700 transition hover:bg-amber-100"
              >
                券を発行する
              </Link>
              <Link
                href="/update"
                className="rounded-lg bg-amber-600 px-3 py-1.5 text-white shadow-sm transition hover:bg-amber-700"
              >
                券を使う
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>

        <footer className="mt-12 border-t border-amber-200/60 py-6 text-center text-xs text-stone-500">
          &copy; {new Date().getFullYear()} 肩叩き銀行 (Katatataki Bank)
        </footer>
      </body>
    </html>
  );
}