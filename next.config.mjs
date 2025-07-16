/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push("@node-rs/argon2", "@node-rs/bcrypt");
    return config;
  },
  images: {
    remotePatterns: process.env.ALLOWED_IMAGE_DOMAINS.split(",")
      .map((domain) => {
        try {
          const { hostname } = new URL(domain.trim());
          return {
            protocol: "https",
            hostname,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean),
  },
};

export default nextConfig;
