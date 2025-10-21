/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Ignore system files that cause Watchpack errors on Windows
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        '**/node_modules/**',
        '**/.git/**',
        '**/C:/pagefile.sys',
        '**/C:/swapfile.sys',
        '**/C:/hiberfil.sys'
      ],
    };
    return config;
  },
};

module.exports = nextConfig;