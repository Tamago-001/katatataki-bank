import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          デジタル肩たたき券管理システム
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900">
          感謝の気持ちを、確かな1枚に。
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-stone-600">
          肩叩き銀行は、ユニークな「シリアル番号」と「パスコード」で肩たたき券を発行・認証するシステムです。1度使った券は自動的に「利用済み」になり、二重利用を防止します。
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/create"
            className="group rounded-xl border-2 border-amber-200 bg-amber-50/50 p-6 text-left transition hover:border-amber-500 hover:bg-amber-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                For Issuer / 発行者向け
              </span>
              <span className="text-amber-600 transition group-hover:translate-x-1">→</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-stone-900">肩たたき券を発行する</h2>
            <p className="mt-1 text-xs text-stone-600">
              宛名やコースを指定して、シリアル番号付きの肩たたき券を発行します（/create）
            </p>
          </Link>

          <Link
            href="/update"
            className="group rounded-xl border-2 border-emerald-200 bg-emerald-50/50 p-6 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                For User / 利用者向け
              </span>
              <span className="text-emerald-600 transition group-hover:translate-x-1">→</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-stone-900">肩たたき券を使う・検証する</h2>
            <p className="mt-1 text-xs text-stone-600">
              シリアル番号とパスコードを入力して本物か検証し、利用済みにします（/update）
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
