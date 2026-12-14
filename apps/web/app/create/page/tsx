"use client";

import { useState } from "react";
import { createTicket, type TicketData } from "@/app/actions/ticket";

const PRESET_MENUS = [
  "肩たたき 10分コース",
  "肩もみ・肩たたき 15分コース",
  "じっくり肩・背中マッサージ 30分コース",
  "いつでもどこでも肩たたき券（1回）",
];

export default function CreateTicketPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdTicket, setCreatedTicket] = useState<TicketData | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setCopied(false);

    const formData = new FormData(e.currentTarget);
    const result = await createTicket(formData);

    setLoading(false);
    if (result.success && result.ticket) {
      setCreatedTicket(result.ticket);
    } else {
      setError(result.error || "発行に失敗しました。");
    }
  }

  function handleCopyShareText() {
    if (!createdTicket) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const redeemUrl = `${origin}/update?serial=${encodeURIComponent(
      createdTicket.serial
    )}&passcode=${encodeURIComponent(createdTicket.passcode)}`;

    const text = [
      `【肩叩き銀行】肩たたき券が届きました！`,
      `宛名: ${createdTicket.recipient} 様`,
      `内容: ${createdTicket.menu}`,
      createdTicket.message ? `メッセージ: ${createdTicket.message}` : "",
      `------------------------`,
      `シリアル番号: ${createdTicket.serial}`,
      `パスコード: ${createdTicket.passcode}`,
      `使うときはこちら: ${redeemUrl}`,
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="border-b border-stone-100 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            ISSUE TICKET
          </span>
          <h1 className="mt-1 text-2xl font-bold text-stone-900">肩たたき券の発行</h1>
          <p className="mt-1 text-xs text-stone-500">
            条件を入力すると、一意のシリアル番号とパスコードが発行されデータベースに記録されます。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="recipient" className="block text-sm font-semibold text-stone-700">
                贈る相手（宛名） <span className="text-red-500">*</span>
              </label>
              <input
                id="recipient"
                name="recipient"
                type="text"
                required
                placeholder="例: お母さん、お父さん"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label htmlFor="issuer" className="block text-sm font-semibold text-stone-700">
                発行者（あなたの名前） <span className="text-red-500">*</span>
              </label>
              <input
                id="issuer"
                name="issuer"
                type="text"
                required
                placeholder="例: たろう"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>
          </div>

          <div>
            <label htmlFor="menu" className="block text-sm font-semibold text-stone-700">
              コース・内容 <span className="text-red-500">*</span>
            </label>
            <input
              id="menu"
              name="menu"
              type="text"
              required
              defaultValue={PRESET_MENUS[1]}
              list="menu-presets"
              placeholder="例: 肩たたき 15分コース"
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <datalist id="menu-presets">
              {PRESET_MENUS.map((preset) => (
                <option key={preset} value={preset} />
              ))}
            </datalist>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-stone-700">
              一言メッセージ（任意）
            </label>
            <textarea
              id="message"
              name="message"
              rows={2}
              placeholder="例: いつもお仕事ありがとう！疲れたときにいつでも使ってね。"
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-amber-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "発行処理中..." : "肩たたき券を発行する"}
          </button>
        </form>
      </div>

      {/* 発行完了後の券面プレビュー */}
      {createdTicket && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-800">発行された肩たたき券</h2>
            <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800">
              DB登録完了・未使用
            </span>
          </div>

          {/* 銀行券風デザインカード */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-amber-500 bg-gradient-to-br from-amber-50 via-white to-amber-100/70 p-6 shadow-md sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-amber-300/70 pb-4">
              <div>
                <p className="text-xs font-bold tracking-widest text-amber-800">
                  KATATATAKI BANK OFFICIAL TICKET
                </p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-stone-900">
                  肩たたき券
                </h3>
              </div>
              <div className="text-right font-mono text-xs text-stone-600">
                <p>NO. {createdTicket.serial}</p>
                <p className="mt-0.5">
                  発行日:{" "}
                  {new Date(createdTicket.createdAt).toLocaleDateString("ja-JP", {
                    timeZone: "Asia/Tokyo",
                  })}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-lg font-bold text-stone-900">
                {createdTicket.recipient}{" "}
                <span className="text-sm font-normal text-stone-600">様</span>
              </p>
              <div className="rounded-xl bg-white/80 p-4 ring-1 ring-amber-200">
                <p className="text-xs font-semibold text-amber-800">ご利用内容</p>
                <p className="mt-1 text-lg font-bold text-stone-900">{createdTicket.menu}</p>
                {createdTicket.message && (
                  <p className="mt-2 border-t border-dashed border-amber-200 pt-2 text-sm text-stone-600">
                    「{createdTicket.message}」
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-amber-300/70 pt-4">
              <div className="rounded-lg bg-stone-900 px-4 py-2.5 text-white">
                <p className="text-[10px] tracking-wider text-amber-300">SERIAL / PASSCODE</p>
                <p className="mt-0.5 font-mono text-sm font-bold">
                  {createdTicket.serial} <span className="mx-1 text-stone-500">|</span> PASS:{" "}
                  <span className="text-amber-300">{createdTicket.passcode}</span>
                </p>
              </div>
              <p className="text-sm font-semibold text-stone-700">
                発行者: {createdTicket.issuer}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyShareText}
            className="w-full rounded-xl border border-stone-300 bg-white py-3 text-sm font-bold text-stone-800 shadow-sm transition hover:bg-stone-50"
          >
            {copied
              ? "コピーしました！LINEやメールで送信できます"
              : "券の情報と利用リンクをコピーする"}
          </button>
        </section>
      )}
    </div>
  );
}
