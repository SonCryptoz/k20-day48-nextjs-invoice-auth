import { notFound } from "next/navigation";
import { Suspense } from "react";
import InvoiceForm from "@/app/components/InvoiceForm";
import { fetchCustomers, fetchInvoiceById } from "@/app/data";

async function EditInvoiceContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const [invoice, customers] = await Promise.all([fetchInvoiceById(id), fetchCustomers()]);

    if (!invoice) {
        notFound();
    }

    return (
        <InvoiceForm
            key={`${invoice.id}:${invoice.customer_id}:${invoice.amount}:${invoice.status}`}
            customers={customers}
            invoice={invoice}
        />
    );
}

export default function EditInvoicePage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Chỉnh sửa hóa đơn</h1>

            <Suspense
                fallback={<p className="text-sm text-slate-500">Đang tải thông tin hóa đơn...</p>}
            >
                <EditInvoiceContent params={params} />
            </Suspense>
        </div>
    );
}
