
import { Leaf, Recycle, Wind, ShieldCheck, Sun, Droplets } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="bg-[#0a0a0a] pt-56 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter">التزامنا <span className="text-primary">الأخضر</span></h1>
          <p className="text-white/60 text-xl font-light">خشبنا من قلب الطبيعة، ونحافظ عليها لأجيالنا القادمة.</p>
        </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative aspect-square bg-secondary flex items-center justify-center p-24 border border-primary/5">
             <div className="relative w-full h-full border-2 border-primary/20 flex items-center justify-center">
                <Leaf className="w-32 h-32 text-primary opacity-20 absolute" />
                <Sun className="w-16 h-16 text-primary animate-pulse" />
             </div>
          </div>
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">توازن <span className="text-primary">الطبيعة</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                في البدر للخشب، الاستدامة مو بس كلمة، هي مبدأ نمشي عليه. نضمن إن كل متر من خشبنا يجي من غابات محترمة لدورة حياة الطبيعة ومعتمدة عالمياً.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {[
                { icon: Leaf, title: "مصادر موثوقة", desc: "أخشاب معتمدة من غابات مستدامة حول العالم." },
                { icon: Recycle, title: "توفير وهدر أقل", desc: "نعيد تدوير أغلب بقايا الإنتاج في صناعات ثانية." },
                { icon: Wind, title: "بيئة نظيفة", desc: "نستخدم مواد لاصقة عضوية وصديقة للبيئة." },
                { icon: Droplets, title: "حفظ الطاقة", desc: "أنظمة تصنيع ذكية توفر في استهلاك الكهرباء والموية." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-10 h-10 bg-primary/5 text-primary flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
