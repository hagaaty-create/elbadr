
import Link from "next/link";
import { MessageCircle, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xl">
              B
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline leading-none">البدر للخشب</span>
              <span className="text-[10px] uppercase tracking-widest text-white/60">AlBadr Wood</span>
            </div>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            البدر للخشب هي الشركة الرائدة في تقديم الحلول الخشبية المبتكرة في المملكة العربية السعودية منذ عام 2015.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full"><MessageCircle className="w-4 h-4" /></a>
          </div>
        </div>

        <div>
          <h3 className="font-headline text-lg mb-6">روابط سريعة</h3>
          <ul className="space-y-4 text-white/60 text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">منتجاتنا</Link></li>
            <li><Link href="/projects" className="hover:text-primary transition-colors">المشاريع المنفذة</Link></li>
            <li><Link href="/sustainability" className="hover:text-primary transition-colors">الاستدامة</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-lg mb-6">خدماتنا</h3>
          <ul className="space-y-4 text-white/60 text-sm">
            <li><Link href="/contact" className="hover:text-primary transition-colors">طلب عرض سعر</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">طلب عينات خشب</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">الاستشارات الفنية</Link></li>
            <li><Link href="/projects" className="hover:text-primary transition-colors">دعم المشاريع</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-lg mb-6">تواصل معنا</h3>
          <ul className="space-y-4 text-white/60 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>الرياض، المنطقة الصناعية، المملكة العربية السعودية</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span dir="ltr">+966 500 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>info@albadrowood.sa</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:row items-center justify-between gap-4 text-white/40 text-xs text-center md:text-right">
        <p>&copy; {new Date().getFullYear()} البدر للخشب. جميع الحقوق محفوظة.</p>
        <div className="flex gap-6">
          <Link href="#">سياسة الخصوصية</Link>
          <Link href="#">الشروط والأحكام</Link>
        </div>
      </div>
    </footer>
  );
}
