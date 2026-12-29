/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'tagyourproject.com' }],
        destination: 'https://www.tagyourproject.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
