import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Projeto Férias",
  description: "Página sobre minhas férias",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}