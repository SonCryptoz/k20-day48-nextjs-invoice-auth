import { Suspense } from "react";
import InvoiceForm from "@/app/components/InvoiceForm";
import { fetchCustomers } from "@/app/data";

async function CreateInvoiceContent() {
    const customers = await fetchCustomers();
    return <InvoiceForm customers={customers} />;
}

export default function CreateInvoicePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Tạo hóa đơn mới</h1>

            <Suspense fallback={<p className="text-sm text-slate-500">Đang tải biểu mẫu...</p>}>
                <CreateInvoiceContent />
            </Suspense>
        </div>
    );
}
