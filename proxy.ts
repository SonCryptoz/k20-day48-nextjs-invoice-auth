import { jwtVerify } from "jose";
import { type NextRequest, NextResponse } from "next/server";

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

// 1. Kiểm tra xem người dùng đã đăng nhập hay chưa
async function isAuthenticated(req: NextRequest): Promise<boolean> {
    const token = req.cookies.get("session")?.value;
    if (!token || !secretKey) return false;

    try {
        await jwtVerify(token, encodedKey, { algorithms: ["HS256"] });
        return true;
    } catch {
        return false;
    }
}

// 2. proxy middleware để kiểm tra quyền truy cập vào các route
export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const loggedIn = await isAuthenticated(req);

    // Chưa đăng nhập mà vào /dashboard/... -> chuyển về /login
    if (pathname.startsWith("/dashboard") && !loggedIn) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // Đã đăng nhập mà mở /login -> chuyển tới /dashboard
    if (pathname === "/login" && loggedIn) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login"],
};
