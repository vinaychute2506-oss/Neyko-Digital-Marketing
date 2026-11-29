/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV === 'development';
const scriptSrc = isDev
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:;"
  : "script-src 'self' 'unsafe-inline' blob:;";

const cspHeader = `
  default-src 'self';
  ${scriptSrc}
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob:;
  font-src 'self' data:;
  connect-src 'self' blob: data:;
  worker-src 'self' blob:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
`.replace(/\s{2,}/g, ' ').trim();

const isPreviewOrDemoNoindex =
  process.env.VERCEL_ENV === 'preview' || process.env.DEMO_NOINDEX === 'true';

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: cspHeader
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  },
  ...(isPreviewOrDemoNoindex
    ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }]
    : [])
];

const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Decision #1: Insights placeholder library permanently redirected to /about
      {
        source: '/insights',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/insights/:slug*',
        destination: '/about',
        permanent: true,
      },
      // Decision #2: Legacy 7 service slugs consolidated to 4 primary capabilities + /ai-solutions
      {
        source: '/services/ai-marketing',
        destination: '/services/growth-performance',
        permanent: true,
      },
      {
        source: '/services/performance-marketing',
        destination: '/services/growth-performance',
        permanent: true,
      },
      {
        source: '/services/social-media-marketing',
        destination: '/services/brand-social',
        permanent: true,
      },
      {
        source: '/services/branding',
        destination: '/services/brand-social',
        permanent: true,
      },
      {
        source: '/services/ai-content-production',
        destination: '/services/content-production',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/services/digital-data',
        permanent: true,
      },
      {
        source: '/services/marketing-automation',
        destination: '/ai-solutions',
        permanent: true,
      },
      // Legacy placeholder work slugs cleanly redirected to /work
      {
        source: '/work/quantum-retail',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/work/aurora-hospitality',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/work/helix-education',
        destination: '/work',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders
      }
    ];
  }
};

export default nextConfig;
