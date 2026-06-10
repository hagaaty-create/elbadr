
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AlBadr Woodworks | البدر للخشب - إتقان الخشب، فن الثقة',
  description: 'شركة رائدة في منتجات الأخشاب الفاخرة في المملكة العربية السعودية.',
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
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-tajawal antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
