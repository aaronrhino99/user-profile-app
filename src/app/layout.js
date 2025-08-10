import { Geist, Geist_Mono , Inter} from "next/font/google";
import "./globals.css";

// font setup: Inter is a modern, readable font from Google Fonts.
const inter = Inter({
  subsets: ["latin"]
});

export const metadata = {
  title: "User Profile App",
  description: "Progressive Next.js implementation",
};


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
