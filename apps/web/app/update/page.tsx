"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { redeemTicket, type TicketData } from "@/app/actions/ticket";

function UpdateTicketForm() {
  const searchParams = useSearchParams();
  const [serial, setSerial] = useState("");
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [redeemedTicket, setRedeemedTicket] = useState<TicketData | null>(null);

  // URLクエリパラメータがあれば自動入力
  useEffect(() => {
    const qSerial = searchParams.get("serial");
    const qPasscode = searchParams.get("passcode");
    if (qSerial) setSerial(qSerial);
    if (qPasscode) setPasscode(qPasscode);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.set("serial", serial);
    formData.set("passcode", passcode);

    const result = await redeemTicket(formData);
    setLoading(false);

    if (result.success && result.ticket) {
      setRedeemedTicket(result.ticket);
    } else {
      setError(result.error || "検証に失敗しました。");
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="border-b border-stone-100 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            VERIFY & REDEEM
          </span>
          <h1 className="mt-1 text-2xl font-bold text-stone-900">肩たたき券の検証・利用</h1>
          <p className="mt-1 text-xs text-stone-500">
            お手元の「シリアル番号」と「パスコード」を入力してください。本物であれば「利用済み」に更新されます。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="serial" className="block text-sm font-semibold text-stone-700">
              シリアル番号 <span className="text-red-500">*</span>
            </label>
            <input
              id="serial"
              name="serial"
              type="text"
              required
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
              placeholder="例: KT-1234-5678"
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 font-mono text-sm uppercase focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </div>

          <div>
            <label htmlFor="passcode" className="block text-sm font-semibold text-stone-700">
              パスコード（6桁） <span className="text-red-500">*</span>
            </label>
            <input
              id="passcode"
              name="passcode"
              type="text"
              inputMode="numeric"
              required
              maxLength={6}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="例: 012345"
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 font-mono text-sm tracking-widest focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "検証中..." : "券を検証して利用済みにする"}
          </button>
        </form>
      </div>

      {/* 検証・利用完了表示 */}
      {redeemedTicket && (
        <section className="relative overflow-hidden rounded-2xl border-2 border-emerald-500 bg-emerald-50/70 p-6 shadow-md sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                認証成功・利用済み処理完了
              </span>
              <h2 className="mt-3 text-xl font-extrabold text-stone-900">
                肩たたき券が使用されました！
              </h2>
            </div>
            <div className="flex h-16 w-16 rotate-12 items-center justify-center rounded-full border-4 border-red-500/80 text-xs font-extrabold text-red-600/90">
              利用済
            </div>
          </div>

          <p className="mt-2 text-sm text-stone-700">
            この画面を発行者（<strong>{redeemedTicket.issuer}</strong>）に見せて、肩たたきを受け取ってください。
          </p>

          <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl bg-white p-4 text-sm ring-1 ring-emerald-200 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-stone-500">シリアル番号</dt>
              <dd className="font-mono font-bold text-stone-900">{redeemedTicket.serial}</dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">利用日時</dt>
              <dd className="font-semibold text-stone-900">
                {redeemedTicket.usedAt
                  ? new Date(redeemedTicket.usedAt).toLocaleString("ja-JP", {
                      timeZone: "Asia/Tokyo",
                    })
                  : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">宛名 / 発行者</dt>
              <dd className="font-semibold text-stone-900">
                {redeemedTicket.recipient} 様（発行: {redeemedTicket.issuer}）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">コース内容</dt>
              <dd className="font-bold text-emerald-800">{redeemedTicket.menu}</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}

export default function UpdateTicketPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-stone-500">読み込み中...</div>}>
      <UpdateTicketForm />
    </Suspense>
  );
}
