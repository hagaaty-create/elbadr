
import type {Metadata} from 'next';
import './globals.css';
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: 'AlBadr Woodworks | البدر للخشب - إتقان الخشب، فن الثقة',
  description: 'شركة رائدة في منتجات الأخشاب الفاخرة في المملكة العربية السعودية.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@200;300;400;500;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-tajawal antialiased selection:bg-primary selection:text-white relative">
        {children}
        
        {/* Floating WhatsApp Button */}
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:mr-2 transition-all duration-500 whitespace-nowrap font-bold">تحدث معنا</span>
        </a>
      </body>
    </html>
  );
}
