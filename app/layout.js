import "./globals.css";

export const metadata = {
  title: "CIS 285 Final Exam",
  description: "Next.js frontend connected to an Express.js backend."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
