import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "static.wikia.nocookie.net",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "images.justwatch.com",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "upload.wikimedia.org",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "m.media-amazon.com",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "prodimage.images-bn.com",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;
