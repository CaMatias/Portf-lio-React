import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfólio • Caique Matias",
  description: "Portfólio minimalista em tons cinza e preto com cards 3D.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-black text-zinc-200 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
