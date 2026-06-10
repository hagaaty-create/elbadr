
import Image from "next/image";
import { Leaf, Recycle, Wind, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function SustainabilityPage() {
  const forestImg = PlaceHolderImages.find(img => img.id === "sustainability-forest");

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#111111] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">الاستدامة</h1>
          <p className="text-white/60 text-lg">نحن نؤمن بأن المستقبل الأخضر يبدأ من اختيار الموارد المسؤولة.</p>
        </div>
      </section>

      {/* Hero Sustainability */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
            <Image
              src={forestImg?.imageUrl || ""}
              alt="Sustainable Forest"
              fill
              className="object-cover"
              data-ai-hint="sustainable forest"
            />
          </div>
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold text-primary">التزامنا تجاه الكوكب</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                في البدر للخشب، لا نكتفي بتقديم أفضل المنتجات فحسب، بل نلتزم أيضاً بضمان أن عملياتنا تترك أثراً إيجابياً على البيئة. نحن نتبع بروتوكولات صارمة في اختيار مصادر الأخشاب وإدارة النفايات.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <Leaf className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-bold">مصادر مسؤولة</h4>
                  <p className="text-sm text-muted-foreground">نشتري الأخشاب فقط من الموردين الحاصلين على شهادات الاستدامة العالمية.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Recycle className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-bold">تقليل النفايات</h4>
                  <p className="text-sm text-muted-foreground">نقوم بإعادة تدوير بقايا الخشب لاستخدامها في تطبيقات صناعية أخرى.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Wind className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-bold">مواد صديقة للبيئة</h4>
                  <p className="text-sm text-muted-foreground">نستخدم غراء ومواد تشطيب ذات انبعاثات منخفضة من المواد العضوية المتطايرة.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-bold">كفاءة الطاقة</h4>
                  <p className="text-sm text-muted-foreground">مصانعنا تعمل بأنظمة حديثة موفرة للطاقة لتقليل البصمة الكربونية.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
