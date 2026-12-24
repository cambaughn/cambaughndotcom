/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `output: 'standalone'` here on purpose: that's for self-hosting, and it
  // breaks Vercel's own packaging step (onBuildComplete) on Next 16.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // /baughn-family is a separate, private, password-protected site. It is a plain
  // static page that loads its files by relative path, so it must keep its trailing
  // slash: Next's automatic slash removal is turned off. The page itself adds the
  // slash when someone arrives at the bare path.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: '/baughn-family', destination: 'https://baughn-family.vercel.app/' },
      { source: '/baughn-family/', destination: 'https://baughn-family.vercel.app/' },
      { source: '/baughn-family/:path+', destination: 'https://baughn-family.vercel.app/:path+' },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' http://localhost:3000 https://cambaughn.com;"
          }
        ],
      },
    ]
  },
};

export default nextConfig;
