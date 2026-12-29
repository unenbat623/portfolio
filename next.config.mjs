/** @type {import('next').NextConfig} */
const githubPages = process.env.DEPLOY_TARGET === "github-pages";
const basePath = githubPages ? "/portfolio" : "";
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: githubPages,
};

export default nextConfig;
