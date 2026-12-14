"use server";

import { kv } from "@vercel/kv";
import { randomInt } from "crypto";

export interface TicketData {
  serial: string;
  passcode: string;
  recipient: string;
  issuer: string;
  menu: string;
  message: string;
  status: "unused" | "used";
  createdAt: string;
  usedAt?: string;
}

export interface CreateTicketResult {
  success: boolean;
  ticket?: TicketData;
  error?: string;
}

export interface RedeemTicketResult {
  success: boolean;
  ticket?: TicketData;
  error?: string;
}

/**
 * ランダムなシリアル番号を生成 (例: KT-4829-1930)
 */
function generateSerial(): string {
  const part1 = randomInt(1000, 10000);
  const part2 = randomInt(1000, 10000);
  return `KT-${part1}-${part2}`;
}

/**
 * 6桁のランダムなパスコードを生成 (例: 094821)
 */
function generatePasscode(): string {
  return randomInt(0, 1000000).toString().padStart(6, "0");
}

/**
 * 肩たたき券を発行して Vercel KV に保存する
 */
export async function createTicket(formData: FormData): Promise<CreateTicketResult> {
  try {
    const recipient = String(formData.get("recipient") || "").trim();
    const issuer = String(formData.get("issuer") || "").trim();
    const menu = String(formData.get("menu") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!recipient || !issuer || !menu) {
      return { success: false, error: "宛名・発行者・コース内容は必須です。" };
    }

    // 重複しないシリアル番号を生成
    let serial = generateSerial();
    let exists = await kv.exists(`ticket:${serial}`);
    while (exists) {
      serial = generateSerial();
      exists = await kv.exists(`ticket:${serial}`);
    }

    const passcode = generatePasscode();
    const ticket: TicketData = {
      serial,
      passcode,
      recipient,
      issuer,
      menu,
      message,
      status: "unused",
      createdAt: new Date().toISOString(),
    };

    // Vercel KV に保存（有効期限なし）
    await kv.set(`ticket:${serial}`, ticket);

    return { success: true, ticket };
  } catch (err) {
    console.error("Failed to create ticket:", err);
    return {
      success: false,
      error: "券の発行中にエラーが発生しました。KVの接続設定を確認してください。",
    };
  }
}

/**
 * シリアル番号とパスコードを検証し、未使用であれば「利用済み」に更新する
 */
export async function redeemTicket(formData: FormData): Promise<RedeemTicketResult> {
  const rawSerial = String(formData.get("serial") || "").trim().toUpperCase();
  const passcode = String(formData.get("passcode") || "").trim();

  if (!rawSerial || !passcode) {
    return { success: false, error: "シリアル番号とパスコードの両方を入力してください。" };
  }

  const key = `ticket:${rawSerial}`;
  const lockKey = `lock:${key}`;

  try {
    // 同時リクエストによる二重利用を防ぐための分散ロック（5秒間）
    const acquired = await kv.set(lockKey, "1", { nx: true, ex: 5 });
    if (!acquired) {
      return {
        success: false,
        error: "現在処理中です。数秒おいてから再度お試しください。",
      };
    }

    try {
      const ticket = await kv.get<TicketData>(key);

      if (!ticket) {
        return {
          success: false,
          error: "無効なシリアル番号です。番号をお確かめください。",
        };
      }

      if (ticket.passcode !== passcode) {
        return {
          success: false,
          error: "パスコードが一致しません。",
        };
      }

      if (ticket.status === "used") {
        const usedDate = ticket.usedAt
          ? new Date(ticket.usedAt).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })
          : "日時不明";
        return {
          success: false,
          ticket,
          error: `この肩たたき券はすでに利用済みです（利用日時: ${usedDate}）。`,
        };
      }

      // ステータスを「利用済み」へ更新
      const updatedTicket: TicketData = {
        ...ticket,
        status: "used",
        usedAt: new Date().toISOString(),
      };

      await kv.set(key, updatedTicket);

      return { success: true, ticket: updatedTicket };
    } finally {
      // ロック解除
      await kv.del(lockKey);
    }
  } catch (err) {
    console.error("Failed to redeem ticket:", err);
    return {
      success: false,
      error: "検証処理中にサーバーエラーが発生しました。",
    };
  }
}
