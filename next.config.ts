import type { NextConfig } from "next";

const RESUME_FILE = "/Jatin_Punjabi_Internship_Resume.pdf";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  },
  async rewrites() {
    return [{ source: "/resume", destination: RESUME_FILE }];
  },
  async headers() {
    return [
      {
        source: "/resume",
        headers: [{ key: "Content-Disposition", value: 'inline; filename="Jatin_Punjabi_Resume.pdf"' }],
      },
    ];
  },
};

export default nextConfig;
