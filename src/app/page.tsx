
import Link from "next/link";
import { ArrowLeft, Hammer, Ruler, Shapes, ShieldCheck, Factory, Timer, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <main className="min-h-screen bg-white selection:bg-primary selection:text-white">
      <Navbar />

      {/* Hero Section - Pure Typography & Geometry */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 luxury-grid overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        
        <div className="relative z-10 text-center max-w-5xl space-y-12">
          <div className="flex justify-center mb-4">
             <div className="w-1 bg-primary h-16 animate-bounce"></div>
          </div>
          
          <div className="space-y-4">
            <span className="text-primary font-bold tracking-[0.4em] uppercase text-sm block mb-4">إتقان . جودة . ثقة</span>
            <h1 className="text-6xl md:text-9xl font-extrabold text-[#111] leading-[1.1] tracking-tighter">
              نصنع لغتـك <br /> <span className="text-primary italic font-light">الخشبيـة</span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
            الريادة في توريد وتصنيع أجود ألواح الخشب الهندسية والقشرة الطبيعية في المملكة العربية السعودية.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Button asChild size="lg" className="bg-[#111] hover:bg-primary text-white px-12 h-16 text-lg transition-all rounded-none group">
              <Link href="/products" className="flex items-center gap-3">
                استعراض المنتجات
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-[#111] text-[#111] hover:bg-[#111] hover:text-white px-12 h-16 text-lg rounded-none">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">طلب استشارة فنية</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-12 flex flex-col items-center gap-2 text-muted-foreground animate-pulse">
          <span className="text-[10px] uppercase tracking-[0.3em]">اكتشف المزيد</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* Core Values - Iconic Typography */}
      <section className="py-40 px-6 max-w-7xl mx-auto border-y border-neutral-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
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
            <div key={i} className="space-y-8 group">
              <div className="w-20 h-20 border border-neutral-200 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                <val.icon className="w-8 h-8 text-[#111] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">{val.title}</h3>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Solutions Section */}
      <section className="py-40 bg-[#0a0a0a] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-32">
            <div className="space-y-6 max-w-2xl">
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">منتجاتنا الرائدة</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">حلول خشبية <br /> <span className="text-white/40 font-light">تتحدى الزمن.</span></h2>
            </div>
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black h-16 px-10 rounded-none text-lg">
              <Link href="/products">كتالوج المنتجات</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10">
            {[
              { id: "01", title: "ألواح MDF", desc: "خامة مثالية للأثاث العصري، متوفرة بسماكات متنوعة وتشطيبات فائقة النعومة." },
              { id: "02", title: "خشب كونتر", desc: "المتانة القصوى للمطابخ والأبواب والرفوف الثقيلة، مقاوم للالتواء." },
              { id: "03", title: "قشرة طبيعية", desc: "جمال الطبيعة في كل تفصيل، قشرة أوروبية فاخرة للكسوات الجدارية." },
              { id: "04", title: "ألواح متخصصة", desc: "ألواح مقاومة للحريق والرطوبة للمشاريع التجارية والمباني العامة." }
            ].map((item, i) => (
              <div key={i} className="bg-[#0a0a0a] p-16 space-y-8 hover:bg-neutral-900 transition-colors">
                <span className="text-primary font-mono text-xl">{item.id}</span>
                <h3 className="text-4xl font-bold">{item.title}</h3>
                <p className="text-white/60 text-lg font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Standards - Icons */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { icon: Factory, label: "صناعة محلية بمواصفات عالمية" },
            { icon: ShieldCheck, label: "ضمان جودة معتمد" },
            { icon: Timer, label: "التزام بمواعيد التوريد" },
            { icon: Leaf, label: "استدامة في مصادر الخشب" }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-6 group">
              <item.icon className="w-12 h-12 mx-auto text-neutral-300 group-hover:text-primary transition-colors" />
              <p className="text-sm font-bold uppercase tracking-widest text-neutral-500">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-40 bg-primary text-white text-center px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">فلنبدأ قصة نجاح جديدة.</h2>
          <p className="text-xl md:text-2xl font-light opacity-80">نحن هنا لتوفير الدعم الفني واللوجستي لمشروعك القادم.</p>
          <Button asChild size="lg" className="bg-white text-[#111] hover:bg-neutral-100 h-20 px-16 text-xl font-bold rounded-none">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">تواصل معنا الآن</a>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
