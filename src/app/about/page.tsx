
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const aboutImg = PlaceHolderImages.find(img => img.id === "about-wood");
  const factoryImg = PlaceHolderImages.find(img => img.id === "hero-factory");

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#111111] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">من نحن</h1>
          <p className="text-white/60 text-lg">قصة شغف، إرث من الجودة، ومستقبل من الابتكار في عالم الأخشاب.</p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">تأسست لخدمة التميز</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              تأسست شركة البدر للخشب في عام 2015 في مدينة الرياض، برؤية واضحة لتغيير مفهوم تجارة وصناعة الخشب في المملكة. بدأنا كموزعين للأخشاب الفاخرة، وسرعان ما تطورنا لنصبح منتجين ومصنعين بأحدث التقنيات العالمية.
            </p>
            <div className="grid grid-cols-2 gap-8 py-6">
              <div className="space-y-2">
                <span className="text-4xl font-bold text-primary">9+</span>
                <p className="text-sm font-medium">سنوات من الخبرة</p>
              </div>
              <div className="space-y-2">
                <span className="text-4xl font-bold text-primary">500+</span>
                <p className="text-sm font-medium">مشروع مكتمل</p>
              </div>
              <div className="space-y-2">
                <span className="text-4xl font-bold text-primary">2</span>
                <p className="text-sm font-medium">مصانع (الرياض وجدة)</p>
              </div>
              <div className="space-y-2">
                <span className="text-4xl font-bold text-primary">100%</span>
                <p className="text-sm font-medium">رضا العملاء</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-video lg:aspect-square">
            <Image
              src={factoryImg?.imageUrl || ""}
              alt="AlBadr Factory"
              fill
              className="object-cover"
              data-ai-hint="wood factory"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#F5F5F5] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-12 shadow-sm space-y-6">
            <h3 className="text-2xl font-headline font-bold text-accent">رؤيتنا</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              أن نكون الخيار الأول والملهم لكل مصمم ومقاول في الشرق الأوسط، من خلال تقديم حلول خشبية هندسية تجمع بين الجمال والوظيفة والاستدامة.
            </p>
          </div>
          <div className="bg-white p-12 shadow-sm space-y-6">
            <h3 className="text-2xl font-headline font-bold text-accent">رسالتنا</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              توفير أجود أنواع الأخشاب المصنعة محلياً بمعايير عالمية، مع التركيز على الابتكار المستمر وبناء علاقات ثقة طويلة الأمد مع عملائنا.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
