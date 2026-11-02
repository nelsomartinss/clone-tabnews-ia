import "./globals.css";

export const metadata = {
  title: "20/12/2025",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
