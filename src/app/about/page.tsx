
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { History, Target, Eye, Quote, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Abstract Header */}
      <section className="pt-60 pb-32 px-8 text-center luxury-grid">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">من نحن</span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none">
            إرث من <br /> <span className="text-primary italic font-light">الإتقان.</span>
          </h1>
        </div>
      </section>

      {/* Narrative */}
      <section className="py-40 px-8 max-w-6xl mx-auto space-y-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <Quote className="w-16 h-16 text-primary opacity-20" />
            <h2 className="text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight">
              نحن لا نبيع الخشب فحسب، بل نبني جسوراً من الثقة بين المهندس ومنتجه النهائي.
            </h2>
          </div>
          <div className="space-y-12 text-xl font-light text-muted-foreground leading-relaxed">
            <p>
              تأسست شركة البدر للخشب في قلب الرياض عام 2015 برؤية واضحة: سد الفجوة في السوق السعودي بين الجودة العالمية والتوافر المحلي. نحن نؤمن بأن كل قطعة خشب تخرج من مصنعنا تحمل بصمة هويتنا وسمعتنا.
            </p>
            <p>
              اليوم، نفخر بكوننا الشريك الأول للعديد من شركات المقاولات الكبرى ومكاتب التصميم الداخلي في المملكة، موفرين لهم حلولاً مبتكرة تلبي طموحاتهم المعمارية.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-t pt-32">
          {[
            { icon: History, title: "قصتنا", desc: "رحلة بدأت بالشغف وتحولت إلى مؤسسة رائدة في تجارة وتصنيع الخشب." },
            { icon: Target, title: "رسالتنا", desc: "توفير أجود أنواع الأخشاب الهندسية بأسعار تنافسية وخدمة عملاء استثنائية." },
            { icon: Shield, title: "قيمنا", desc: "الشفافية، النزاهة، والبحث المستمر عن الابتكار في صناعة الخشب." }
          ].map((pillar, i) => (
            <div key={i} className="space-y-8">
              <pillar.icon className="w-10 h-10 text-primary" />
              <h3 className="text-2xl font-bold tracking-tight">{pillar.title}</h3>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
