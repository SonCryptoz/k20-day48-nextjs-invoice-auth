import Link from "next/link";
import { Suspense } from "react";
import DeleteInvoiceButton from "@/app/components/DeleteInvoiceButton";
import InvoiceToast from "@/app/components/InvoiceToast";
import Pagination from "@/app/components/Pagination";
import Search from "@/app/components/Search";
import { fetchFilteredInvoices, fetchTotalPages } from "@/app/data";

async function InvoicesContent({
    searchParams,
}: {
    searchParams?: Promise<{
        search?: string;
        page?: string;
        success?: string;
        toastId?: string;
    }>;
}) {
    const resolvedParams = await searchParams;
    const search = resolvedParams?.search ?? "";
    const currentPage = Math.max(1, Number(resolvedParams?.page) || 1);

    const [invoices, totalPages] = await Promise.all([
        fetchFilteredInvoices(search, currentPage),
        fetchTotalPages(search),
    ]);

    return (
        <>
            <InvoiceToast
                key={resolvedParams?.toastId ?? resolvedParams?.success}
                success={resolvedParams?.success}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Search placeholder="Tìm kiếm theo tên khách hàng..." />

                <Link
                    href="/dashboard/invoices/create"
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    Tạo hóa đơn
                </Link>
            </div>

            {invoices.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
                    Không tìm thấy hóa đơn nào
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                            <tr>
                                <th className="px-4 py-3">ID</th>
                                <th className="px-4 py-3">Tên khách hàng</th>
                                <th className="px-4 py-3">Số tiền</th>
                                <th className="px-4 py-3">Trạng thái</th>
                                <th className="px-4 py-3">Ngày</th>
                                <th className="px-4 py-3 text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {invoices.map((invoice) => {
                                return (
                                    <tr key={invoice.id} className="hover:bg-slate-50">
                                        <td
                                            className="px-4 py-3 font-mono text-xs text-slate-600"
                                            title={invoice.id}
                                        >
                                            #{invoice.id.slice(0, 8)}
                                        </td>
                                        <td className="px-4 py-3 font-medium">{invoice.name}</td>
                                        <td className="px-4 py-3">
                                            {invoice.amount.toLocaleString("vi-VN")} đ
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    invoice.status === "paid"
                                                        ? "bg-emerald-100 text-emerald-700"
                                                        : "bg-amber-100 text-amber-700"
                                                }`}
                                            >
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">{invoice.date}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/dashboard/invoices/${invoice.id}/edit`}
                                                    prefetch={false}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                                                >
                                                    Sửa
                                                </Link>
                                                <DeleteInvoiceButton
                                                    invoiceId={invoice.id}
                                                    search={search}
                                                    page={currentPage}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            <Pagination totalPages={totalPages} />
        </>
    );
}

export default function InvoicesPage({
    searchParams,
}: {
    searchParams?: Promise<{
        search?: string;
        page?: string;
        success?: string;
        toastId?: string;
    }>;
}) {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Invoices</h1>

            <Suspense
                fallback={<p className="text-sm text-slate-500">Đang tải danh sách hóa đơn...</p>}
            >
                <InvoicesContent searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
