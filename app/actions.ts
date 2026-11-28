"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, deleteSession } from "./lib/session";
import bcrypt from "bcryptjs";
import { fetchUserByEmail } from "./data";

const sql = neon(process.env.DATABASE_URL!);

export type InvoiceFormState = {
    errors?: {
        customerId?: string[];
        amount?: string[];
        status?: string[];
    };
    message?: string | null;
};

const InvoiceSchema = z.object({
    customerId: z.coerce
        .number({ error: "Vui lòng chọn khách hàng." })
        .int()
        .positive("Khách hàng không hợp lệ."),
    amount: z.coerce
        .number({ error: "Vui lòng nhập số tiền hợp lệ." })
        .int("Số tiền phải là số nguyên VNĐ.")
        .positive("Số tiền phải lớn hơn 0."),
    status: z.enum(["pending", "paid"], {
        error: "Trạng thái phải là pending hoặc paid.",
    }),
});

// 1. Tạo hóa đơn mới
export async function createInvoice(
    _prevState: InvoiceFormState,
    formData: FormData,
): Promise<InvoiceFormState> {
    const validatedFields = InvoiceSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Thiếu hoặc sai thông tin. Không thể tạo hóa đơn.",
        };
    }

    const { customerId, amount, status } = validatedFields.data;
    const date = new Date().toISOString().split("T")[0];

    try {
        await sql`
        INSERT INTO invoices (customer_id, amount, status, date)
        VALUES (${customerId}, ${amount}, ${status}, ${date});
        `;
    } catch {
        return {
            message: "Lỗi cơ sở dữ liệu: Không thể tạo hóa đơn.",
        };
    }

    revalidatePath("/dashboard/invoices");
    revalidatePath("/dashboard");
    redirect(`/dashboard/invoices?success=created&toastId=${Date.now()}`);
}

// 2. Cập nhật hóa đơn (dùng bind(null, id) từ form)
export async function updateInvoice(
    id: string,
    _prevState: InvoiceFormState,
    formData: FormData,
): Promise<InvoiceFormState> {
    const validatedFields = InvoiceSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Thiếu hoặc sai thông tin. Không thể cập nhật hóa đơn.",
        };
    }

    const { customerId, amount, status } = validatedFields.data;

    try {
        await sql`
        UPDATE invoices
        SET customer_id = ${customerId}, amount = ${amount}, status = ${status}
        WHERE id = ${id}::uuid;
        `;
    } catch {
        return {
            message: "Lỗi cơ sở dữ liệu: Không thể cập nhật hóa đơn.",
        };
    }

    revalidatePath("/dashboard/invoices");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/invoices/[id]/edit", "page");
    redirect(`/dashboard/invoices?success=updated&toastId=${Date.now()}`);
}

// 3. Xóa hóa đơn (dùng bind(null, id) từ nút Xóa)
export async function deleteInvoice(id: string, search: string, page: number) {
    await sql`
    DELETE FROM invoices
    WHERE id = ${id}::uuid;
  `;

    revalidatePath("/dashboard/invoices");
    revalidatePath("/dashboard");

    const params = new URLSearchParams({ success: "deleted" });
    params.set("toastId", String(Date.now()));
    if (search) params.set("search", search);
    if (page > 1) params.set("page", String(page));
    redirect(`/dashboard/invoices?${params.toString()}`);
}

// 4. Đăng nhập
export type LoginFormState = {
    message?: string | null;
};

const LoginSchema = z.object({
    email: z.email(),
    password: z.string().min(1),
});

export async function authenticate(
    _prevState: LoginFormState,
    formData: FormData,
): Promise<LoginFormState> {
    const parsed = LoginSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!parsed.success) {
        return { message: "Email hoặc mật khẩu không chính xác." };
    }

    const { email, password } = parsed.data;

    try {
        const user = await fetchUserByEmail(email);
        if (!user) {
            return { message: "Email hoặc mật khẩu không chính xác." };
        }

        const passwordsMatch = await bcrypt.compare(password, user.password);
        if (!passwordsMatch) {
            return { message: "Email hoặc mật khẩu không chính xác." };
        }

        await createSession({
            userId: user.id,
            email: user.email,
            name: user.name,
        });
    } catch {
        return { message: "Đã xảy ra lỗi khi đăng nhập. Vui lòng thử lại." };
    }

    redirect("/dashboard");
}

// 5. Đăng xuất
export async function logout() {
    await deleteSession();
    redirect("/login");
}
