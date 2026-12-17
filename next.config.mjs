/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old addresses still land somewhere sensible after the refresh
  async redirects() {
    return [
      { source: '/music', destination: '/drums', permanent: true },
      { source: '/web', destination: '/work?kind=web', permanent: true },
      { source: '/mobile', destination: '/work?kind=app', permanent: true },
      { source: '/games', destination: '/work?kind=game', permanent: true },
      { source: '/game-dev', destination: '/work?kind=game', permanent: true },
      { source: '/services', destination: '/contact', permanent: true },
      { source: '/photography/gallery', destination: '/photography', permanent: true },
      { source: '/admin/:path*', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig
