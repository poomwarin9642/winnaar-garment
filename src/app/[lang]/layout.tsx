import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { getDictionary, Locale } from "@/lib/dictionary";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Winnaar Garment | รับผลิตเสื้อผ้าครบวงจร",
  description: "โรงงานรับผลิตเสื้อผ้า OEM/ODM บริการตัดเย็บ สกรีน ปัก มาตรฐานส่งออก",
};

export default async function RootLayout({
  children,
  params: { lang },
}: Readonly<{
  children: React.ReactNode;
  params: { lang: Locale };
}>) {
  const dict = await getDictionary(lang);

  return (
    <html lang={lang}>
      <body className={inter.className}>
        {/* แถบเมนูด้านบน (Navbar) */}
        <nav className="p-4 bg-slate-900 text-white flex justify-between items-center shadow-md">
          <div className="font-bold text-2xl tracking-wider">WINNAAR</div>
          
          <div className="flex gap-6 items-center font-medium">
            <Link href={`/${lang}`} className="hover:text-blue-400 transition">{dict.navigation.home}</Link>
            <Link href={`/${lang}/services`} className="hover:text-blue-400 transition">{dict.navigation.services}</Link>
            <Link href={`/${lang}/portfolio`} className="hover:text-blue-400 transition">{dict.navigation.portfolio}</Link>
            <Link href={`/${lang}/quotation`} className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition">
              {dict.navigation.quotation}
            </Link>
          </div>
        </nav>

        {/* เนื้อหาของแต่ละหน้าจะมาโผล่ตรงนี้ */}
        {children}
      </body>
    </html>
  );
}