
import Link from "next/link";
import { ArrowLeft, Factory, ShieldCheck, Timer, Leaf, MessageCircle, Ruler, Shapes, Hammer, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - Minimalist Art */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="mb-8 flex justify-center">
             <div className="w-24 h-24 border-2 border-primary flex items-center justify-center rotate-45 group hover:rotate-0 transition-transform duration-500">
                <Hammer className="w-10 h-10 text-primary -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
             </div>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
            إتقان الخشب <span className="text-primary">.</span> فن الثقة
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            نحول أجود أنواع الأخشاب الأوروبية إلى تحف فنية هندسية تليق بطموحاتكم المعمارية.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild size="lg" className="bg-primary hover:bg-accent text-white px-12 h-16 text-lg transition-all hover:scale-105">
              <Link href="/products">استكشف المجموعة</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white hover:text-black px-12 h-16 text-lg">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">اطلب استشارة</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto border-b">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative aspect-square border border-primary/20 flex items-center justify-center bg-secondary/50 p-20 group">
            <Shapes className="w-full h-full text-primary/10 group-hover:text-primary/20 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Ruler className="w-20 h-20 text-primary mx-auto mb-4" />
                <span className="block text-4xl font-bold text-primary">دقة 100%</span>
              </div>
            </div>
          </div>
          <div className="space-y-10">
            <div className="inline-block px-6 py-2 bg-primary/5 text-primary text-sm font-bold tracking-[0.2em] uppercase border-r-2 border-primary">
              فلسفتنا في العمل
            </div>
            <h2 className="text-5xl font-bold leading-tight">
              أكثر من مجرد خشب، <br/><span className="text-primary font-light">إنه إرث نصنعه لك.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              منذ عام 2015، ونحن في "البدر للخشب" نكرس جهودنا لتوفير حلول خشبية هندسية تجمع بين المتانة الفائقة والجمال الأخاذ. نؤمن بأن كل قطعة خشب تروي قصة إبداع.
            </p>
            <div className="pt-6">
               <Button asChild variant="link" className="text-primary p-0 text-xl group h-auto">
                <Link href="/about" className="flex items-center gap-4">
                  تعرف على رحلتنا
                  <ArrowLeft className="w-6 h-6 group-hover:translate-x-[-8px] transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Iconic Masterpiece */}
      <section className="py-32 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { icon: Leaf, title: "استدامة مطلقة", desc: "نختار أخشابنا من غابات مدارة بمسؤولية لضمان مستقبل أخضر." },
              { icon: Factory, title: "تصنيع ذكي", desc: "أحدث التقنيات الألمانية في الرياض وجدة لضمان الجودة." },
              { icon: Timer, title: "التزام زمني", desc: "نحترم وقتكم؛ تنفيذ وتسليم في فترات قياسية." },
              { icon: ShieldCheck, title: "ثقة ممتدة", desc: "ضمان يصل إلى 10 سنوات على كافة منتجاتنا." }
            ].map((feature, i) => (
              <div key={i} className="group space-y-8 p-8 hover:bg-white transition-all duration-500 border border-transparent hover:border-primary/10">
                <div className="w-20 h-20 bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <feature.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Visual Icons */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
              <h2 className="text-5xl font-bold">حلولنا <span className="text-primary">الخشبية</span></h2>
              <Button asChild variant="outline" className="h-14 px-8 border-primary text-primary hover:bg-primary hover:text-white transition-all">
                <Link href="/products">عرض الملف الفني</Link>
              </Button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: "ألواح MDF", icon: Shapes, desc: "للأثاث العصري والدهانات الفاخرة." },
                { title: "خشب كونتر", icon: Ruler, desc: "للمطابخ والخزائن ذات التحمل العالي." },
                { title: "قشرة طبيعية", icon: Trophy, desc: "لللمسات الكلاسيكية والكسوات الفاخرة." }
              ].map((cat, i) => (
                <div key={i} className="border p-12 space-y-8 group hover:border-primary transition-colors">
                  <cat.icon className="w-16 h-16 text-primary/40 group-hover:text-primary transition-colors" />
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold">{cat.title}</h3>
                    <p className="text-muted-foreground font-light text-lg">{cat.desc}</p>
                  </div>
                  <Button variant="ghost" className="p-0 text-primary hover:bg-transparent flex items-center gap-2 text-lg">
                    التفاصيل <ArrowLeft className="w-5 h-5" />
                  </Button>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA - Bold & Minimal */}
      <section className="py-40 bg-primary text-white text-center px-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-l border-white h-full"></div>
            ))}
          </div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-7xl font-bold leading-tight tracking-tighter">
            هل أنت مستعد لبدء مشروعك القادم؟
          </h2>
          <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto">
            تواصل مع مستشارينا الفنيين اليوم واحصل على عينات مجانية لجميع منتجاتنا.
          </p>
          <div className="flex justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-secondary px-16 h-20 text-xl font-bold group">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                <MessageCircle className="w-6 h-6" />
                تحدث مع خبير مبيعات
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
