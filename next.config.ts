import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  transpilePackages: ["next-mdx-remote"],
  async redirects() {
    return [
      {
        source: "/setup",
        destination:
          "https://raw.githubusercontent.com/rahul-choudhury/dotfiles/main/.config/yadm/setup-linux.sh",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
