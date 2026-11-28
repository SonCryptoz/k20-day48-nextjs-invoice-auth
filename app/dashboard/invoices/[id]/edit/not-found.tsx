import Link from "next/link";

export default function InvoiceNotFound() {
    return (
        <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Không tìm thấy hóa đơn</h2>
            <p className="mt-2 text-sm text-slate-600">
                Hóa đơn bạn đang tìm không tồn tại hoặc đã bị xóa khỏi hệ thống.
            </p>
            <Link
                href="/dashboard/invoices"
                className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Quay lại danh sách hóa đơn
            </Link>
        </div>
    );
}
