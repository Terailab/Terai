import "./globals.css";
export const metadata = {
  title: "TERAI — AI yang berarti.",
  description:
    "TERAI adalah studio riset AI terapan. Pelajari AI, jelajahi riset, produk, dan solusi AI untuk kebutuhan organisasi.",
  icons: { icon: "/assets/terai-logo.webp" },
};
export default function Layout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
