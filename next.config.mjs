/** @type {import('next').NextConfig} */
const staticPages = process.env.DEPLOY_TARGET === "github-pages";
const basePath = staticPages ? "/portfolio" : "";
const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(staticPages ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
