import "./globals.css";
import { LocalLoopProvider } from "@/components/LocalLoopProvider";

export const metadata = {
  title: "LocalLoop — Your neighborhood, in the loop",
  description:
    "LocalLoop brings neighborhood updates, nearby businesses, private groups, and trusted services into one local community."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LocalLoopProvider>{children}</LocalLoopProvider>
      </body>
    </html>
  );
}
