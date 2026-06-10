
import Link from "next/link";
import { MessageCircle, Instagram, Linkedin, Mail, Phone, MapPin, Shapes } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-32 pb-16 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 mb-24 relative z-10">
        <div className="space-y-10">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-primary flex items-center justify-center text-white font-bold text-2xl">
              B
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold leading-none tracking-tighter">البدر للخشب</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">AlBadr Wood</span>
            </div>
          </Link>
          <p className="text-white/40 text-lg font-light leading-relaxed">
            منذ عام 2015، نحن نصمم المستقبل بلمسات خشبية هندسية لا تضاهى في الجودة والجمال.
          </p>
          <div className="flex gap-6">
            {[Linkedin, Instagram, MessageCircle].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-white/10 hover:border-primary hover:text-primary transition-all flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-10 text-primary uppercase tracking-widest text-xs">خريطة الموقع</h3>
          <ul className="space-y-6 text-white/50 text-base font-light">
            <li><Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">المجموعة الفنية</Link></li>
            <li><Link href="/sustainability" className="hover:text-primary transition-colors">الاستدامة</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">اتصل بنا</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-10 text-primary uppercase tracking-widest text-xs">الخدمات الفنية</h3>
          <ul className="space-y-6 text-white/50 text-base font-light">
            <li><button className="hover:text-primary transition-colors">طلب عينات خشب</button></li>
            <li><button className="hover:text-primary transition-colors">الاستشارات الفنية</button></li>
            <li><button className="hover:text-primary transition-colors">دعم المهندسين</button></li>
            <li><button className="hover:text-primary transition-colors">دليل المنتجات PDF</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-10 text-primary uppercase tracking-widest text-xs">التواصل الفوري</h3>
          <ul className="space-y-8 text-white/50 text-base font-light">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span className="leading-relaxed">الرياض، المنطقة الصناعية، المملكة العربية السعودية</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span dir="ltr">+966 500 000 000</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>info@albadrowood.sa</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-white/30 text-xs tracking-widest">
        <p>&copy; {new Date().getFullYear()} البدر للخشب. كافة الحقوق محفوظة.</p>
        <div className="flex gap-12">
          <Link href="#" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
          <Link href="#" className="hover:text-white transition-colors">الشروط والأحكام</Link>
        </div>
      </div>
    </footer>
  );
}
