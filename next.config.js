/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,

  async redirects() {
    return [
      {
        source: "/werkgebied/barneveld",
        destination: "/werkgebied/",
        permanent: true,
      },
      {
        source: "/werkgebied/ermelo",
        destination: "/werkgebied/",
        permanent: true,
      },
      {
        source: "/werkgebied/harderwijk",
        destination: "/werkgebied/",
        permanent: true,
      },
      {
        source: "/werkgebied/nijkerk",
        destination: "/werkgebied/",
        permanent: true,
      },
      {
        source: "/werkgebied/putten",
        destination: "/werkgebied/",
        permanent: true,
      },
      {
        source: "/werkgebied/voorthuizen",
        destination: "/werkgebied/",
        permanent: true,
      },
    ];
  },

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

module.exports = nextConfig;
