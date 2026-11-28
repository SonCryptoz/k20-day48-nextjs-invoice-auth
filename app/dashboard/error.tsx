"use client";

import { useEffect } from "react";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="mx-auto max-w-md rounded-xl border border-rose-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-bold text-rose-700">Đã xảy ra lỗi khi tải dữ liệu</h2>
            <p className="mt-2 text-sm text-slate-600">
                Đường dẫn hoặc dữ liệu không hợp lệ. Vui lòng thử lại.
            </p>
            <button
                type="button"
                onClick={() => reset()}
                className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Thử lại
            </button>
        </div>
    );
}
