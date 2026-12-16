/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
