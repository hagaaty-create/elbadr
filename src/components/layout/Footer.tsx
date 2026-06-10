
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Linkedin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-24 mb-32">
          {/* Brand */}
          <div className="space-y-8">
            <Link href="/" className="block">
              <span className="text-3xl font-black tracking-tighter">البدر <span className="text-primary">للخشب</span></span>
            </Link>
            <p className="text-muted-foreground font-light leading-relaxed text-lg">
              رواد توريد الخشب الهندسي في المملكة العربية السعودية منذ عام 2015. جودة بلا مساومة.
            </p>
          </div>

          {/* Nav */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">الروابط</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link href="/products" className="hover:text-primary transition-colors">المنتجات</Link></li>
              <li><Link href="/sustainability" className="hover:text-primary transition-colors">الاستدامة</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">الدعم الفني</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><button className="hover:text-primary">دعم المهندسين</button></li>
              <li><button className="hover:text-primary">طلب كتالوج PDF</button></li>
              <li><button className="hover:text-primary">الاستشارات الفنية</button></li>
              <li><button className="hover:text-primary">مبيعات الجملة</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">تواصل معنا</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground">الرياض، المنطقة الصناعية، المملكة العربية السعودية</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span dir="ltr" className="text-muted-foreground">+966 500 000 000</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground">info@albadrowood.sa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400">
            © {new Date().getFullYear()} ALBADR WOODWORKS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            {[Instagram, Linkedin, MessageCircle].map((Icon, i) => (
              <Icon key={i} className="w-5 h-5 text-neutral-300 hover:text-primary cursor-pointer transition-colors" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
