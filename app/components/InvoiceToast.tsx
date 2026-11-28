"use client";

import { useEffect, useState } from "react";

const successMessages = new Map([
    ["created", "Tạo hóa đơn thành công."],
    ["updated", "Cập nhật hóa đơn thành công."],
    ["deleted", "Xóa hóa đơn thành công."],
]);

export default function InvoiceToast({ success }: { success?: string }) {
    const message = success ? successMessages.get(success) : undefined;
    const [visible, setVisible] = useState(Boolean(message));

    useEffect(() => {
        if (!message) return;

        const url = new URL(window.location.href);
        url.searchParams.delete("success");
        url.searchParams.delete("toastId");
        window.history.replaceState(null, "", url);

        const timeout = window.setTimeout(() => setVisible(false), 5000);
        return () => window.clearTimeout(timeout);
    }, [message]);

    if (!message || !visible) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed right-4 top-4 z-50 flex items-center gap-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-lg"
        >
            <span>{message}</span>
            <button
                type="button"
                aria-label="Đóng thông báo"
                onClick={() => setVisible(false)}
                className="text-lg leading-none text-emerald-700 hover:text-emerald-900"
            >
                ×
            </button>
        </div>
    );
}
