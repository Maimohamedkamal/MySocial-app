// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// //  images: {
// //     remotePatterns: [new URL('https://route-posts.routemisr.com/**/**')],
// //   }

//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "route-posts.routemisr.com",
//         pathname: "/**", // يسمح بأي مسار داخل هذا الدومين
//       },
//     ],
//   },
  
// };

// export default nextConfig;






/** @type {import('next').NextConfig} */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "route-posts.routemisr.com",
        pathname: "/**", // كل المسارات من هذا الدومين
      },
      {
        protocol: "https",
        hostname: "pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev",
        pathname: "/**", // كل المسارات من هذا الدومين
      },
    ],
  },
};

export default nextConfig;
