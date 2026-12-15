import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import BootstrapClient from "@/components/BootstrapClient";
import { Toaster } from "react-hot-toast";
import Providers from "./providers";

export const metadata = {
  title: {
    default:
      "Alpha Edge IT Services | IT Hardware & Networking Solutions UK",
    template: "%s | Alpha Edge IT Services",
  },

  description:
    "Alpha Edge IT Services provides enterprise IT hardware and networking solutions across the UK, including switches, routers, firewalls, servers, storage, cabling and networking equipment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BootstrapClient />
        <Toaster
          position="top-right"
          reverseOrder={false}
        />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}