/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // No script-src on purpose: the Meta Pixel and Google tag need inline scripts, and a
          // strict script policy would break them. These directives close the other doors.
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The bare domain goes to www, which is the address search engines should keep.
      {
        source: "/:path*",
        has: [{ type: "host", value: "megaenergias.com.mx" }],
        destination: "https://www.megaenergias.com.mx/:path*",
        permanent: true,
      },
      // Pages of the old Squarespace site, so old links and Google results still land somewhere useful.
      { source: "/cotiza", destination: "/es", permanent: true },
      { source: "/monitoreo", destination: "/es", permanent: true },
      { source: "/inicio", destination: "/es", permanent: true },
    ];
  },
};

export default nextConfig;
