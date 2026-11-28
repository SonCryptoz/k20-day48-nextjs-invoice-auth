"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { logout } from "@/app/actions";

function ConfirmLogoutButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {pending ? "Đang đăng xuất..." : "Đăng xuất"}
        </button>
    );
}

export default function LogoutButton() {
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
                className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 8.25V6A2.25 2.25 0 0013.5 3.75h-6A2.25 2.25 0 005.25 6v12A2.25 2.25 0 007.5 20.25h6A2.25 2.25 0 0015.75 18v-2.25M18.75 12H9.75m0 0l3-3m-3 3l3 3"
                    />
                </svg>
                Đăng xuất
            </button>

            <dialog
                ref={dialogRef}
                aria-labelledby="logout-title"
                onCancel={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        setIsOpen(false);
                    }
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border-0 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/50"
            >
                <div className="p-6">
                    <h2 id="logout-title" className="text-lg font-semibold">
                        Xác nhận đăng xuất
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Phiên đăng nhập hiện tại sẽ kết thúc. Bạn sẽ cần đăng nhập lại để truy cập dashboard.
                    </p>

                    <form action={logout} className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                            Hủy
                        </button>
                        <ConfirmLogoutButton />
                    </form>
                </div>
            </dialog>
        </>
    );
}
