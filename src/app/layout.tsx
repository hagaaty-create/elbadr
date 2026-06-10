
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AlBadr Woodworks | البدر للخشب - نجارة الخشب، بناء الثقة',
  description: 'Leading luxury wood products company in Saudi Arabia, specializing in MDF, Plywood, and Veneer boards.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700;800&family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
