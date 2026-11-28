import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);
const ITEMS_PER_PAGE = 5;

export interface InvoiceRow {
    id: string; // Đã chuyển sang UUID
    customer_id: number;
    name: string;
    amount: number;
    status: "paid" | "pending";
    date: string;
}

export interface CustomerRow {
    id: number;
    name: string;
}

export interface UserRow {
    id: string;
    name: string;
    email: string;
    password: string;
}

// 1. Lấy 5 hóa đơn mới nhất cho trang /dashboard
export async function fetchLatestInvoices(): Promise<InvoiceRow[]> {
    const data = await sql`
    SELECT
      invoices.id,
      invoices.customer_id,
      customers.name,
      invoices.amount,
      invoices.status,
      invoices.date::text AS date
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    ORDER BY invoices.date DESC, invoices.id DESC
    LIMIT 5;
  `;
    return data as InvoiceRow[];
}

// 2. Lấy danh sách khách hàng (gồm id và name) theo thứ tự ID
export async function fetchCustomers(): Promise<CustomerRow[]> {
    const data = await sql`
    SELECT id, name FROM customers ORDER BY id;
  `;
    return data as CustomerRow[];
}

// 3. Lấy hóa đơn có lọc theo search (ILIKE) và phân trang
export async function fetchFilteredInvoices(
    search: string,
    currentPage: number,
): Promise<InvoiceRow[]> {
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    const data = await sql`
    SELECT
      invoices.id,
      invoices.customer_id,
      customers.name,
      invoices.amount,
      invoices.status,
      invoices.date::text AS date
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE customers.name ILIKE ${`%${search}%`}
    ORDER BY invoices.date DESC, invoices.id DESC
    LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset};
  `;

    return data as InvoiceRow[];
}

// 4. Tính tổng số trang dựa trên từ khóa search
export async function fetchTotalPages(search: string): Promise<number> {
    const limit = ITEMS_PER_PAGE;
    const data = await sql`
    SELECT COUNT(*) AS total
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE customers.name ILIKE ${`%${search}%`};
  `;
    const totalInvoices = Number(data[0].total);
    return Math.ceil(totalInvoices / limit);
}

// 5. Lấy chi tiết 1 hóa đơn theo UUID cho trang /dashboard/invoices/[id]/edit
export async function fetchInvoiceById(id: string): Promise<InvoiceRow | null> {
    const data = await sql`
    SELECT
      invoices.id,
      invoices.customer_id,
      customers.name,
      invoices.amount,
      invoices.status,
      invoices.date::text AS date
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.id = ${id}::uuid
    LIMIT 1;
  `;
    return (data[0] as InvoiceRow) ?? null;
}

// 6. Lấy thông tin user theo email (dùng cho trang /login)
export async function fetchUserByEmail(email: string): Promise<UserRow | null> {
    const data = await sql`
    SELECT id, name, email, password
    FROM users
    WHERE email = ${email}
    LIMIT 1;
  `;
    return (data[0] as UserRow) ?? null;
}
