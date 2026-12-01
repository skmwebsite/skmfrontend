import { BaseUrl } from "@/src/utils/BaseUrl";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SESSION_COOKIE = "skm_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

const ALLOWED_PATHS = [
  /^verify-otp$/,
  /^logout$/,
  /^customer-address(\/[^/]+)?$/,
  /^pincode-check$/,
  /^pincode\/[^/]+$/,
  /^create-order$/,
  /^orders\/history$/,
];

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

const isSameOrigin = (request: NextRequest) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

const callBackend = (
  request: NextRequest,
  path: string,
  token: string | undefined,
  method: string,
  body?: string
) => {
  const headers: Record<string, string> = {
    Accept: request.headers.get("accept") ?? "application/json",
    "ngrok-skip-browser-warning": "true",
  };
  const contentType = request.headers.get("content-type");
  if (contentType) headers["Content-Type"] = contentType;
  if (token) headers.Authorization = `Bearer ${token}`;

  return fetch(`${BaseUrl}api/${path}${request.nextUrl.search}`, {
    method,
    headers,
    body,
    cache: "no-store",
  });
};

const handler = async (
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) => {
  const { path: segments } = await params;
  if (
    segments.some(
      (segment) =>
        segment === "." || segment === ".." || /[/\\\0]/.test(segment)
    )
  ) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  const path = segments.map(encodeURIComponent).join("/");
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  if (request.method === "GET" && path === "status") {
    return NextResponse.json(
      { authenticated: !!token },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }

  if (!ALLOWED_PATHS.some((pattern) => pattern.test(path))) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  if (request.method !== "GET" && !isSameOrigin(request)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  if ((path === "logout" || path === "verify-otp") && request.method !== "POST") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  if (path === "logout") {
    if (token) {
      await callBackend(request, path, token, "POST").catch(() => null);
    }
    const response = NextResponse.json({ success: true });
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  const hasBody = request.method !== "GET" && request.method !== "DELETE";
  const body = hasBody ? await request.text() : undefined;

  let backendResponse: Response;
  try {
    backendResponse = await callBackend(
      request,
      path,
      token,
      request.method,
      body || undefined
    );
  } catch {
    return NextResponse.json({ message: "Bad gateway" }, { status: 502 });
  }

  const text = await backendResponse.text();
  const isJson = backendResponse.headers
    .get("content-type")
    ?.includes("application/json");

  let sessionToken: string | undefined;
  let payload = text;

  if (path === "verify-otp" && backendResponse.ok && isJson) {
    try {
      const json = JSON.parse(text);
      if (typeof json?.data?.token === "string") {
        sessionToken = json.data.token;
        delete json.data.token;
        payload = JSON.stringify(json);
      }
    } catch {
      // Not JSON after all: pass it through and set no cookie.
    }
  }

  const response = new NextResponse(payload, {
    status: backendResponse.status,
    headers: {
      "Content-Type":
        backendResponse.headers.get("content-type") ?? "application/json",
      "Cache-Control": "private, no-store",
    },
  });

  if (sessionToken) {
    response.cookies.set(SESSION_COOKIE, sessionToken, {
      ...cookieOptions,
      maxAge: SESSION_MAX_AGE,
    });
  } else if (backendResponse.status === 401) {
    response.cookies.delete(SESSION_COOKIE);
  }

  return response;
};

export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE };
