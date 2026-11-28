"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createInvoice, updateInvoice } from "@/app/actions";
import type { CustomerRow, InvoiceRow } from "@/app/data";

export default function InvoiceForm({
    customers,
    invoice,
}: {
    customers: CustomerRow[];
    invoice?: InvoiceRow;
}) {
    const action = invoice ? updateInvoice.bind(null, invoice.id) : createInvoice;
    const [state, formAction, pending] = useActionState(action, {
        message: "",
        errors: {},
    });

    const customerError = state.errors?.customerId?.[0];
    const amountError = state.errors?.amount?.[0];
    const statusError = state.errors?.status?.[0];

    return (
        <form
            action={formAction}
            noValidate
            className="max-w-xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            {/* Chọn khách hàng */}
            <div className="space-y-1.5">
                <label htmlFor="customerId" className="block text-sm font-medium text-slate-700">
                    Khách hàng
                </label>
                <select
                    id="customerId"
                    name="customerId"
                    defaultValue={invoice?.customer_id ?? ""}
                    aria-invalid={Boolean(customerError)}
                    aria-describedby="customerId-error"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                >
                    <option value="" disabled>
                        -- Chọn khách hàng --
                    </option>
                    {customers.map((customer) => (
                        <option key={customer.id} value={customer.id}>
                            {customer.name}
                        </option>
                    ))}
                </select>
                <div id="customerId-error" aria-live="polite" aria-atomic="true">
                    {customerError && <p className="text-sm text-rose-600">{customerError}</p>}
                </div>
            </div>

            {/* Nhập số tiền (VNĐ) */}
            <div className="space-y-1.5">
                <label htmlFor="amount" className="block text-sm font-medium text-slate-700">
                    Số tiền (VNĐ)
                </label>
                <input
                    id="amount"
                    name="amount"
                    type="number"
                    step="1"
                    placeholder="Ví dụ: 150000"
                    defaultValue={invoice?.amount ?? ""}
                    aria-invalid={Boolean(amountError)}
                    aria-describedby="amount-error"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                <div id="amount-error" aria-live="polite" aria-atomic="true">
                    {amountError && <p className="text-sm text-rose-600">{amountError}</p>}
                </div>
            </div>

            {/* Chọn trạng thái */}
            <fieldset
                className="space-y-2"
                aria-invalid={Boolean(statusError)}
                aria-describedby="status-error"
            >
                <legend className="text-sm font-medium text-slate-700">Trạng thái hóa đơn</legend>
                <div className="flex items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input
                            type="radio"
                            name="status"
                            value="pending"
                            defaultChecked={invoice?.status === "pending"}
                            className="h-4 w-4 text-blue-600"
                        />
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                            pending
                        </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input
                            type="radio"
                            name="status"
                            value="paid"
                            defaultChecked={invoice?.status === "paid"}
                            className="h-4 w-4 text-blue-600"
                        />
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                            paid
                        </span>
                    </label>
                </div>
                <div id="status-error" aria-live="polite" aria-atomic="true">
                    {statusError && <p className="text-sm text-rose-600">{statusError}</p>}
                </div>
            </fieldset>

            {/* Thông báo lỗi chung (VD: lỗi database từ try/catch) */}
            <div aria-live="polite" aria-atomic="true">
                {state.message && (
                    <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
                    >
                        {state.message}
                    </p>
                )}
            </div>

            {/* Nút hành động */}
            <div className="flex items-center justify-end gap-3 pt-2">
                <Link
                    href="/dashboard/invoices"
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                    Hủy
                </Link>
                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {pending ? "Đang lưu..." : invoice ? "Lưu thay đổi" : "Tạo hóa đơn"}
                </button>
            </div>
        </form>
    );
}
