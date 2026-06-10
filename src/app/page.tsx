
import Link from "next/link";
import { ArrowLeft, Hammer, Ruler, Shapes, ShieldCheck, Factory, Timer, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، استفسار من موقع البدر للخشب";

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col items-center justify-center px-6 pt-40 luxury-grid overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white"></div>
        
        <div className="relative z-10 text-center max-w-5xl space-y-12">
          <div className="flex flex-col items-center gap-6">
             <div className="w-[1px] bg-primary/30 h-16"></div>
             <span className="text-primary font-bold tracking-[0.6em] uppercase text-xs md:text-sm block">إتقان . جودة . ثقة</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-[#111] leading-[1.1] tracking-tighter">
            نفصّل لك <br /> <span className="text-primary font-light italic">عالمك الخشبي</span>
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-500 font-light max-w-2xl mx-auto leading-relaxed">
            الرواد في توريد وتصنيع أجود ألواح الخشب الهندسية والقشرة الطبيعية بقلب المملكة. شغلنا يتكلم عنّا.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Button asChild size="lg" className="bg-[#111] hover:bg-primary text-white px-12 h-16 text-md transition-all rounded-none group shadow-2xl">
              <Link href="/products" className="flex items-center gap-3">
                شف منتجاتنا
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-neutral-200 bg-transparent text-[#111] hover:bg-neutral-50 px-12 h-16 text-md rounded-none">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">خذ استشارة فنية</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-12 flex flex-col items-center gap-2 text-neutral-300 animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* Core Values */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24">
          {[
            { 
              icon: Shapes, 
              title: "تنوعنا يفرق", 
              desc: "حلول متكاملة من ألواح الـ MDF والكونتر بمواصفات عالمية تبيض الوجه قدام المهندسين والمصانع." 
            },
            { 
              icon: Ruler, 
              title: "بالملّي نشتغل", 
              desc: "دقتنا الهندسية في كل لوح نطلعه من المصنع تضمن لك جودة ما تتغير، وهذا سر ثقتنا." 
            },
            { 
              icon: Hammer, 
              title: "خبرة أجيال", 
              desc: "جامعين بين أحدث التقنيات الأوروبية والخبرة المحلية العميقة في سوق الخشب السعودي." 
            }
          ].map((val, i) => (
            <div key={i} className="space-y-8 group text-center md:text-right">
              <div className="w-14 h-14 border border-neutral-100 flex items-center justify-center mx-auto md:mr-0 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                <val.icon className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">{val.title}</h3>
              <p className="text-lg text-neutral-500 font-light leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Solutions in CARDS */}
      <section className="py-40 bg-[#0a0a0a] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="space-y-6">
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">وش نقدم لك؟</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">منتجات خشبية <br /> <span className="text-white/30 font-light italic">ما توفيها الكلمات.</span></h2>
            </div>
            {/* Fixed visibility for Catalog button on dark background */}
            <Button asChild className="border border-white/20 bg-transparent text-white hover:bg-white hover:text-black h-16 px-10 rounded-none text-md transition-colors">
              <Link href="/products">الكتالوج الكامل</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: "01", title: "ألواح MDF", desc: "الخيار الأول للأثاث المودرن، تشطيب ناعم وسماكات تلبي احتياجك.", icon: Shapes },
              { id: "02", title: "خشب كونتر", desc: "للمطابخ والأبواب اللي تبيها تدوم، قوة وصلابة ضد الالتواء.", icon: Ruler },
              { id: "03", title: "قشرة طبيعية", desc: "جمال الطبيعة بلمسة فخمة، قشرة أوروبية تجمّل جدرانك وأثاثك.", icon: Leaf },
              { id: "04", title: "ألواح خاصة", desc: "مقاومة للحريق والرطوبة، للمشاريع اللي تطلب أعلى معايير السلامة.", icon: ShieldCheck }
            ].map((item, i) => (
              <div key={i} className="group bg-white/5 border border-white/10 p-10 space-y-8 hover:bg-primary/10 hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500"></div>
                <span className="text-primary font-mono text-xs tracking-widest block">{item.id}</span>
                <item.icon className="w-8 h-8 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-white/50 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="py-32 px-6 border-b border-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-16">
          {[
            { icon: Factory, label: "صناعة وطنية بمعايير عالمية" },
            { icon: ShieldCheck, label: "ضمان جودة معتمد" },
            { icon: Timer, label: "دقة في مواعيد التوريد" },
            { icon: Leaf, label: "خشبنا من مصادر مستدامة" }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-6 group">
              <item.icon className="w-8 h-8 mx-auto text-neutral-200 group-hover:text-primary transition-colors duration-500" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 group-hover:text-neutral-600 transition-colors">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 bg-primary text-white text-center px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">نبي نكون جزء من مشروعك.</h2>
          <p className="text-xl md:text-2xl font-light opacity-80">فريقنا جاهز يدعمك فنيّاً ولوجستيّاً في أي وقت.</p>
          <Button asChild size="lg" className="bg-white text-[#111] hover:bg-neutral-100 h-20 px-16 text-xl font-bold rounded-none shadow-2xl">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">تواصل معنا الحين</a>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
