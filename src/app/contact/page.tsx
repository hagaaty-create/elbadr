
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function ContactPage() {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#111111] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">اتصل بنا</h1>
          <p className="text-white/60 text-lg">نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في مشاريعكم.</p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold text-primary">تواصل مباشر</h2>
              <p className="text-muted-foreground">يمكنكم زيارة مكاتبنا أو التواصل معنا عبر القنوات التالية:</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-none shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">الفرع الرئيسي - الرياض</h4>
                  <p className="text-muted-foreground">المنطقة الصناعية، الرياض، المملكة العربية السعودية</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-none shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">الهاتف والفاكس</h4>
                  <p dir="ltr" className="text-muted-foreground">+966 11 000 0000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-none shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">البريد الإلكتروني</h4>
                  <p className="text-muted-foreground">sales@albadrowood.sa</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t">
              <h4 className="font-bold text-lg mb-6">طلب استفسار فوري عبر واتساب</h4>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-primary hover:bg-accent text-white h-14 rounded-none flex-1">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    مبيعات الرياض
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-14 rounded-none flex-1 border-primary text-primary hover:bg-primary/5">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    مبيعات جدة
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#F5F5F5] p-10 lg:p-16">
            <h3 className="text-2xl font-headline font-bold mb-8">أرسل لنا رسالة</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم بالكامل</Label>
                <Input id="name" placeholder="أدخل اسمك هنا" className="rounded-none bg-white border-none h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">رقم الجوال</Label>
                <Input id="phone" placeholder="05XXXXXXXX" className="rounded-none bg-white border-none h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" placeholder="example@mail.com" className="rounded-none bg-white border-none h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">تفاصيل الرسالة</Label>
                <Textarea id="message" placeholder="اكتب رسالتك أو تفاصيل مشروعك هنا" className="rounded-none bg-white border-none min-h-[150px]" />
              </div>
              <Button type="submit" className="w-full bg-[#111111] text-white hover:bg-primary h-14 rounded-none transition-colors">
                إرسال الرسالة
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
