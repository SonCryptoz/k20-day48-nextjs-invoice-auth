"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteInvoice } from "@/app/actions";

function ConfirmDeleteButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {pending ? "Đang xóa..." : "Xóa hóa đơn"}
        </button>
    );
}

export default function DeleteInvoiceButton({
    invoiceId,
    search,
    page,
}: {
    invoiceId: string;
    search: string;
    page: number;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="rounded-md border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
                Xóa
            </button>

            <dialog
                ref={dialogRef}
                aria-labelledby={`delete-invoice-title-${invoiceId}`}
                onCancel={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        setIsOpen(false);
                    }
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border-0 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/50"
            >
                <div className="space-y-4 p-6">
                    <div>
                        <h2
                            id={`delete-invoice-title-${invoiceId}`}
                            className="text-lg font-semibold"
                        >
                            Xác nhận xóa hóa đơn
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                            Bạn có chắc muốn xóa hóa đơn #{invoiceId.slice(0, 8)}? Hành động này
                            không thể hoàn tác.
                        </p>
                    </div>

                    <form
                        action={deleteInvoice.bind(null, invoiceId, search, page)}
                        className="flex justify-end gap-3"
                    >
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                            Hủy
                        </button>
                        <ConfirmDeleteButton />
                    </form>
                </div>
            </dialog>
        </>
    );
}
