
import Link from "next/link";
import { ArrowLeft, Hammer, Ruler, Shapes, ShieldCheck, Factory, Timer, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - Refined Spacing */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-40 luxury-grid overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white"></div>
        
        <div className="relative z-10 text-center max-w-5xl space-y-12">
          <div className="flex flex-col items-center gap-6">
             <div className="w-[1px] bg-primary/30 h-16"></div>
             <span className="text-primary font-bold tracking-[0.6em] uppercase text-xs md:text-sm block">إتقان . جودة . ثقة</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#111] leading-[1.2] tracking-tighter">
            نصنع لغتـك <br /> <span className="text-primary font-light italic">الخشبيـة</span>
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-500 font-light max-w-2xl mx-auto leading-relaxed">
            الريادة في توريد وتصنيع أجود ألواح الخشب الهندسية والقشرة الطبيعية في المملكة العربية السعودية.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Button asChild size="lg" className="bg-[#111] hover:bg-primary text-white px-12 h-16 text-md transition-all rounded-none group shadow-2xl">
              <Link href="/products" className="flex items-center gap-3">
                استعراض المنتجات
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-neutral-200 text-[#111] hover:bg-neutral-50 px-12 h-16 text-md rounded-none">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">طلب استشارة فنية</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-12 flex flex-col items-center gap-2 text-neutral-300 animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* Core Values - Elegant Icons */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24">
          {[
            { 
              icon: Shapes, 
              title: "تنوع هندسي", 
              desc: "نقدم حلولاً متكاملة من ألواح الـ MDF والكونتر بمواصفات عالمية تلبي احتياجات المصانع والمهندسين." 
            },
            { 
              icon: Ruler, 
              title: "دقة متناهية", 
              desc: "التزامنا بالمعايير الهندسية الدقيقة في كل لوح نمرره عبر خطوط إنتاجنا يضمن لك أفضل النتائج." 
            },
            { 
              icon: Hammer, 
              title: "حرفية الجيل", 
              desc: "نجمع بين التقنيات الأوروبية الحديثة والخبرة المحلية العميقة في سوق الخشب السعودي." 
            }
          ].map((val, i) => (
            <div key={i} className="space-y-8 group text-center md:text-right">
              <div className="w-16 h-16 border border-neutral-100 flex items-center justify-center mx-auto md:mr-0 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                <val.icon className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">{val.title}</h3>
              <p className="text-lg text-neutral-500 font-light leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Solutions Section */}
      <section className="py-40 bg-[#0a0a0a] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-32">
            <div className="space-y-6">
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">منتجاتنا الرائدة</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">حلول خشبية <br /> <span className="text-white/30 font-light italic">تتحدى الزمن.</span></h2>
            </div>
            <Button asChild variant="outline" className="border-white/10 text-white hover:bg-white hover:text-black h-16 px-10 rounded-none text-md">
              <Link href="/products">كتالوج المنتجات</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {[
              { id: "01", title: "ألواح MDF", desc: "خامة مثالية للأثاث العصري، متوفرة بسماكات متنوعة وتشطيبات فائقة النعومة." },
              { id: "02", title: "خشب كونتر", desc: "المتانة القصوى للمطابخ والأبواب والرفوف الثقيلة، مقاوم للالتواء." },
              { id: "03", title: "قشرة طبيعية", desc: "جمال الطبيعة في كل تفصيل، قشرة أوروبية فاخرة للكسوات الجدارية." },
              { id: "04", title: "ألواح متخصصة", desc: "ألواح مقاومة للحريق والرطوبة للمشاريع التجارية والمباني العامة." }
            ].map((item, i) => (
              <div key={i} className="bg-[#0a0a0a] p-16 md:p-20 space-y-8 hover:bg-neutral-900/50 transition-all duration-500">
                <span className="text-primary font-mono text-sm tracking-widest">{item.id}</span>
                <h3 className="text-4xl font-bold">{item.title}</h3>
                <p className="text-white/50 text-lg font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="py-32 px-6 border-b border-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-16">
          {[
            { icon: Factory, label: "صناعة محلية بمواصفات عالمية" },
            { icon: ShieldCheck, label: "ضمان جودة معتمد" },
            { icon: Timer, label: "التزام بمواعيد التوريد" },
            { icon: Leaf, label: "استدامة في مصادر الخشب" }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-6 group">
              <item.icon className="w-10 h-10 mx-auto text-neutral-200 group-hover:text-primary transition-colors duration-500" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 group-hover:text-neutral-600 transition-colors">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-40 bg-primary text-white text-center px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">فلنبدأ قصة نجاح جديدة.</h2>
          <p className="text-xl md:text-2xl font-light opacity-80">نحن هنا لتوفير الدعم الفني واللوجستي لمشروعك القادم.</p>
          <Button asChild size="lg" className="bg-white text-[#111] hover:bg-neutral-100 h-20 px-16 text-xl font-bold rounded-none shadow-2xl">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">تواصل معنا الآن</a>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
