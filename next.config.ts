
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/computer-fundamentals.html",
        destination: "/subjects/computer-science-fundamentals",
        permanent: true,
      },
      {
        source: "/DBMS.html",
        destination: "/subjects/database-management-systems",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/explore-syllabus.html",
        destination: "/explore",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
