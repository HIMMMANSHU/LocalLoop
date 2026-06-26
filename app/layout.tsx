import type { Metadata } from "next";
import "./globals.css";
import { LocalLoopProvider } from "@/components/LocalLoopProvider";
import type { ChildrenProps } from "@/types/localLoop";

export const metadata: Metadata = {
  title: "LocalLoop — Your neighborhood, in the loop",
  description:
    "LocalLoop brings neighborhood updates, nearby businesses, private groups, and trusted services into one local community."
};

export default function RootLayout({ children }: ChildrenProps) {
  return (
    <html lang="en">
      <body>
        <LocalLoopProvider>{children}</LocalLoopProvider>
      </body>
    </html>
  );
}
