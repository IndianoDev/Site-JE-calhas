/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      {
        source: '/Produtos/ProdutosPage',
        destination: '/produtos',
        permanent: true,
      },
      {
        source: '/Produtos/EstruturasMetalicas',
        destination: '/produtos/estruturas-metalicas',
        permanent: true,
      },
      {
        source: '/form',
        destination: '/contato',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
