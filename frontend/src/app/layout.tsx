import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import "./globals.css";
import { AppWrapper } from "../context";

const inter = Inter({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Catalyst",
  description: "Adaptive Chemistry Tutorials",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppWrapper>
          <ThemeProvider theme={theme}>
            {children}
          </ThemeProvider>
        </AppWrapper>
      </body>
    </html>
  );
}
