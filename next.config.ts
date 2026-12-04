const toOrigin = (url?: string) => {
  try {
    return url ? new URL(url).origin : undefined;
  } catch {
    return undefined;
  }
};

const apiOrigins = [
  ...new Set(
    [
      toOrigin(process.env.NEXT_PUBLIC_BASE_URL),
      toOrigin(process.env.NEXT_PUBLIC_STORAGE_URL),
    ].filter((origin): origin is string => Boolean(origin)),
  ),
];

const imageOrigins = [
  ...new Set([...apiOrigins, "https://dashboard.shreekakajimasale.com"]),
];

const turnstileOrigin = "https://challenges.cloudflare.com";

// Reported rather than enforced: inline scripts, Lottie and Turnstile can't be
// fully verified against a strict policy without a browser pass.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${turnstileOrigin}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${apiOrigins.join(" ")}`.trim(),
  "font-src 'self' data:",
  `connect-src 'self' ${apiOrigins.join(" ")} ${turnstileOrigin}`.trim(),
  `frame-src ${turnstileOrigin}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageOrigins.map((origin) => {
      const { protocol, hostname, port } = new URL(origin);
      return {
        protocol: protocol.replace(":", "") as "http" | "https",
        hostname,
        port,
      };
    }),
    localPatterns: [
      { pathname: "/api/instagram-thumbnail" },
      { pathname: "/**", search: "" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          {
            key: "Content-Security-Policy-Report-Only",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
