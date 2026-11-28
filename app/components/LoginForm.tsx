"use client";

import { useActionState } from "react";
import { authenticate, type LoginFormState } from "@/app/actions";

export default function LoginForm() {
    const initialState: LoginFormState = { message: null };
    const [state, formAction, isPending] = useActionState(authenticate, initialState);

    return (
        <form
            action={formAction}
            className="w-full max-w-md space-y-5 rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
        >
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Đăng nhập</h1>
                <p className="mt-1 text-sm text-slate-600">
                    Đăng nhập để truy cập hệ thống quản lý hóa đơn
                </p>
            </div>

            <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="user@nextmail.com"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                    Mật khẩu
                </label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
            </div>

            <div aria-live="polite" aria-atomic="true">
                {state.message && (
                    <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                        {state.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
        </form>
    );
}
