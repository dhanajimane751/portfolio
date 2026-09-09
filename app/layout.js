import "./globals.css";

export const metadata = {
  title: "Dhanaji | Full-Stack Web Developer",
  description:
    "Portfolio of Dhanaji, a Full-Stack Web Developer specializing in MERN stack, Next.js, React, Node.js, and web application development.",
  keywords: [
    "Dhanaji",
    "Full-Stack Web Developer",
    "MERN Stack",
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Portfolio",
  ],
  authors: [{ name: "Dhanaji" }],
  icons: {
    icon: "/portfolio.png",
    shortcut: "/portfolio.png",
    apple: "/portfolio.png",
  },
  openGraph: {
    title: "Dhanaji | Full-Stack Web Developer",
    description:
      "Portfolio of Dhanaji, a Full-Stack Web Developer specializing in MERN stack, Next.js, and modern web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0b0f19] text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
