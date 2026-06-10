
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Factory, ShieldCheck, Timer, Leaf, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-factory");
  const aboutImg = PlaceHolderImages.find(img => img.id === "about-wood");
  const productImages = PlaceHolderImages.filter(img => img.id.startsWith("product-"));
  const projectImages = PlaceHolderImages.filter(img => img.id.startsWith("project-")).slice(0, 3);

  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ""}
          alt="AlBadr Factory"
          fill
          className="object-cover brightness-[0.4]"
          priority
          data-ai-hint="wood factory"
        />
        <div className="relative z-10 text-center px-6 max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-4xl md:text-7xl font-headline font-bold text-white mb-6 leading-tight">
            نجارة الخشب، بناء الثقة
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/90 mb-10 italic">
            Crafting Wood, Building Trust
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-accent text-white px-10 h-14 text-lg rounded-none w-full sm:w-auto">
              <Link href="/products">منتجاتنا</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black px-10 h-14 text-lg rounded-none w-full sm:w-auto">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">اطلب عرض سعر</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section - Legacy Layout */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={aboutImg?.imageUrl || ""}
              alt="Quality Wood"
              fill
              className="object-cover"
              data-ai-hint="wood texture"
            />
          </div>
          <div className="space-y-8">
            <div className="inline-block px-4 py-1 bg-primary/10 text-primary font-bold text-sm uppercase tracking-widest border-r-4 border-primary">
              إرث من الإتقان
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#111111]">
              عن شركة البدر للخشب
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نقدم في البدر للخشب مزيجاً من الحرفية العالمية واللمسة السعودية الأصيلة. ننتج ألواحاً خشبية هندسية فاخرة باستخدام أفضل المواد الأولية من أوروبا، ونطبقها بأحدث التقنيات في مصانعنا بالرياض وجدة.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نعمل مع كبار المصممين والمقاولين لتحويل الأفكار إلى واقع ملموس، مع ضمان أعلى معايير الجودة والاستدامة.
            </p>
            <Button asChild variant="link" className="text-primary p-0 text-lg group">
              <Link href="/about" className="flex items-center gap-2">
                اقرأ المزيد عن قصتنا
                <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-24 bg-[#F5F5F5] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-headline font-bold">منتجات ذات جودة فائقة</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">نفتخر بتقديم تشكيلة واسعة من الأخشاب الهندسية المصنعة وفق أعلى المعايير العالمية.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productImages.slice(0, 4).map((product, idx) => (
              <div key={idx} className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.description}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={product.imageHint}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-headline font-bold text-xl mb-2">{product.description.split(' - ')[0]}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-1">حلول مثالية للديكور الداخلي والأثاث الفاخر.</p>
                  <Button asChild variant="outline" className="w-full rounded-none group-hover:bg-primary group-hover:text-white transition-colors">
                    <Link href="/products">تفاصيل المنتج</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="ghost" className="text-primary hover:bg-primary/5">
              <Link href="/products">عرض جميع المنتجات</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="font-headline font-bold text-lg">أخشاب مستدامة</h3>
            <p className="text-sm text-muted-foreground">نعتمد على مصادر غابات مدارة بمسؤولية لضمان الحفاظ على البيئة.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Factory className="w-8 h-8" />
            </div>
            <h3 className="font-headline font-bold text-lg">تقنيات متطورة</h3>
            <p className="text-sm text-muted-foreground">نستخدم أحدث الآلات الألمانية لضمان دقة التنفيذ وجودة التشطيب.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Timer className="w-8 h-8" />
            </div>
            <h3 className="font-headline font-bold text-lg">سرعة التنفيذ</h3>
            <p className="text-sm text-muted-foreground">نلتزم بجداول زمنية صارمة، مع إمكانية التنفيذ خلال 7 أيام عمل.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-headline font-bold text-lg">ضمان شامل</h3>
            <p className="text-sm text-muted-foreground">ثقتنا في منتجاتنا تمنح عملائنا ضماناً حقيقياً يصل إلى 10 سنوات.</p>
          </div>
        </div>
      </section>

      {/* Projects Highlights */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="text-4xl font-headline font-bold">مشاريعنا المنفذة</h2>
            <p className="text-muted-foreground">نفخر بكوننا جزءاً من أجمل التصاميم المعمارية في المملكة العربية السعودية.</p>
          </div>
          <Button asChild variant="outline" className="rounded-none">
            <Link href="/projects">عرض جميع المشاريع</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectImages.map((project, idx) => (
            <Link key={idx} href="/projects" className="group block relative aspect-[4/5] overflow-hidden bg-black">
              <Image
                src={project.imageUrl}
                alt={project.description}
                fill
                className="object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                data-ai-hint={project.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <p className="text-white/60 text-sm mb-2">{project.description.includes('Riyadh') ? 'الرياض' : project.description.includes('Jeddah') ? 'جدة' : 'الدمام'}</p>
                <h3 className="text-white font-headline font-bold text-xl">{project.description.split(' in ')[0]}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-[#AD611F] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-white relative z-10">
            هل لديك مشروع؟ دعنا نساعدك في اختيار الخشب المناسب
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto relative z-10">
            فريقنا من الخبراء جاهز لتقديم المشورة الفنية وعينات مجانية لمشروعك القادم.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 px-12 h-14 font-bold rounded-none w-full sm:w-auto">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                تحدث مع خبير عبر واتساب
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
