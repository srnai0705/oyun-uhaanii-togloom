import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Оюунлаг — Хамтдаа сэтгэж, хамтдаа хөгжицгөөе",
  description:
    "Хүүхдийн анхаарал, логик сэтгэлгээг тоглоомоор хөгжүүлэх Монгол хэл дээрх заавар, санаанууд.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
