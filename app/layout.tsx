import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Balance Financiero',
  description: 'Aplicación para gestionar ingresos y gastos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}