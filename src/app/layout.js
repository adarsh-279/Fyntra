import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "Fyntra",
  description: "AI Finance Platform",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.className} h-full antialiased`}>
        <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#111827] font-sans">
          <Header />
          <main className="min-h-screen">{children}</main>
          <footer className="bg-blue-100 py-12">
            <div className="container mx-auto px-4 text-center text-[#6B7280]">
              <p>Made with ❤️ by Adarsh.</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
