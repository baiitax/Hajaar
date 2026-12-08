import type { NextConfig } from 'next';
const nextConfig:NextConfig={poweredByHeader:false,images:{unoptimized:true,remotePatterns:[{protocol:'https',hostname:'hajaar.com'}]},allowedDevOrigins:['*.e2b.app'],experimental:{optimizePackageImports:['lucide-react']}};
export default nextConfig;
