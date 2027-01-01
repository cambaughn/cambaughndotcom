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
    // This independent Next.js app includes the prefix in its asset URLs.
    const maintenance = 'https://la-city-maintenance.vercel.app/la-city-maintenance'
    // Another independent app (Vite) that builds its asset URLs under /first-aid/.
    const firstAid = 'https://first-aid-black.vercel.app/first-aid'
    return [
      { source: '/first-aid', destination: firstAid + '/' },
      { source: '/first-aid/', destination: firstAid + '/' },
      { source: '/first-aid/:path+', destination: firstAid + '/:path+' },
      { source: '/la-city-maintenance', destination: maintenance },
      { source: '/la-city-maintenance/', destination: maintenance },
      { source: '/la-city-maintenance/:path+', destination: maintenance + '/:path+' },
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
