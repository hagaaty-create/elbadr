
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { History, Target, Eye, Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#0a0a0a] pt-56 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter">قصة <span className="text-primary">إرث</span></h1>
          <p className="text-white/60 text-xl font-light">كيف بدأنا، وأين نقف، وما نعد به المستقبل.</p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 px-6 max-w-5xl mx-auto">
        <div className="space-y-24">
          <div className="text-center space-y-8">
            <Quote className="w-16 h-16 text-primary/20 mx-auto" />
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              نحن نؤمن بأن الخشب هو روح العمارة، ونحن حرّاس تلك الروح.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
             <div className="space-y-6">
                <div className="flex items-center gap-4 text-primary">
                   <History className="w-8 h-8" />
                   <h3 className="text-2xl font-bold">تاريخ من الإتقان</h3>
                </div>
                <p className="text-xl text-muted-foreground font-light leading-relaxed">
                  بدأت "البدر للخشب" في عام 2015 في مدينة الرياض، ليس كمجرد شركة لتجارة الخشب، بل كمشروع شغف لرفع معايير النجارة الهندسية في المنطقة.
                </p>
             </div>
             <div className="space-y-6">
                <div className="flex items-center gap-4 text-primary">
                   <Target className="w-8 h-8" />
                   <h3 className="text-2xl font-bold">رسالة واضحة</h3>
                </div>
                <p className="text-xl text-muted-foreground font-light leading-relaxed">
                  توفير أجود أنواع الأخشاب المصنعة محلياً بمعايير عالمية، مع التركيز على الابتكار المستمر وبناء علاقات ثقة طويلة الأمد.
                </p>
             </div>
          </div>

          <div className="border-y py-24">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                  { label: "سنوات الخبرة", val: "9+" },
                  { label: "مشاريع منجزة", val: "500+" },
                  { label: "مصانع كبرى", val: "2" },
                  { label: "رضا العملاء", val: "100%" }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <span className="block text-5xl font-bold text-primary">{stat.val}</span>
                    <span className="block text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="bg-secondary/50 p-16 space-y-12 text-center">
             <Eye className="w-12 h-12 text-primary mx-auto" />
             <div className="space-y-6">
                <h3 className="text-3xl font-bold">رؤيتنا للمستقبل</h3>
                <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
                  أن نكون الاسم الأكثر موثوقية وإلهاماً في عالم الأخشاب الهندسية، ليس فقط في المملكة، بل في كامل منطقة الشرق الأوسط.
                </p>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
