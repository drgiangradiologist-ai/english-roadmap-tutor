export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; data: Partial<T>; message: string };

const FALLBACK: Record<number, string> = {
  401: "Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.",
  429: "Bạn thao tác hơi nhanh. Nghỉ một phút rồi thử lại.",
};

/** POSTs JSON to our API. Never throws: a dropped connection and a server error both come back as `ok: false` with a message to show. */
export async function postApi<T = unknown>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as T & { message?: string };
    if (res.ok) return { ok: true, data };
    return { ok: false, status: res.status, data, message: data.message ?? FALLBACK[res.status] ?? "Máy chủ báo lỗi. Hãy thử lại." };
  } catch {
    return { ok: false, status: 0, data: {}, message: "Mất kết nối. Hãy thử lại." };
  }
}
