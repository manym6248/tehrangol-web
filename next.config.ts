import type { NextConfig } from 'next';
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: { formats: ['image/avif','image/webp'], remotePatterns: [] },
  async headers() {
    return [{source:'/:path*',headers:[
      {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"},
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
      {key:'Permissions-Policy',value:'geolocation=(), microphone=(), camera=()'}
    ]}];
  }
};
export default config;
