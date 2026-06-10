
import { MessageCircle, Shapes, Ruler, ShieldAlert, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const PRODUCTS = [
  {
    id: "product-mdf",
    title: "ألواح MDF فاخرة",
    icon: Shapes,
    description: "خشب هندسي أملس، مناسب للدهانات والتشطيبات الدقيقة. متوفر بسماكات متعددة.",
    dimensions: "1220 × 2440 مم",
    thickness: "12 - 25 مم",
  },
  {
    id: "product-plywood",
    title: "ألواح خشب كونتر",
    icon: Ruler,
    description: "قوي جداً ومقاوم للالتواء، مثالي للمطابخ والأثاث الثقيل والخزائن.",
    dimensions: "1220 × 2440 مم",
    thickness: "18 مم",
  },
  {
    id: "product-veneer",
    title: "قشرة خشبية طبيعية",
    icon: Award,
    description: "لمحة طبيعية فاخرة تعطي مظهراً أصيلاً للأثاث والكسوات الجدارية.",
    dimensions: "حسب الطلب",
    thickness: "0.6 مم",
  },
  {
    id: "product-fire-resistant",
    title: "ألواح مقاومة للحريق",
    icon: ShieldAlert,
    description: "ألواح معالجة كيميائياً مخصصة للمشاريع الكبيرة والمباني العامة لضمان السلامة.",
    dimensions: "1220 × 2440 مم",
    thickness: "15 - 18 مم",
  }
];

export default function ProductsPage() {
  const getWhatsappUrl = (productName: string) => `https://wa.me/966500000000?text=مرحباً، أرغب في الاستفسار عن منتج: ${productName}`;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#0a0a0a] pt-56 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter">المجموعة <span className="text-primary">الفنية</span></h1>
          <p className="text-white/60 text-xl font-light">ألواح خشبية هندسية مصنعة بدقة واحترافية تليق بأفخم التصاميم.</p>
        </div>
      </section>

      {/* Product List - Iconic Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-white border p-12 flex flex-col group hover:border-primary transition-all duration-500">
              <div className="mb-12">
                <product.icon className="w-24 h-24 text-primary opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-8 flex-1">
                <div>
                  <h2 className="text-4xl font-bold text-foreground mb-4">{product.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed font-light">{product.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-8 text-base border-y py-6">
                  <div>
                    <p className="text-black/40 font-medium mb-1 uppercase tracking-widest text-xs">الأبعاد</p>
                    <p className="font-bold">{product.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-black/40 font-medium mb-1 uppercase tracking-widest text-xs">السماكات</p>
                    <p className="font-bold">{product.thickness}</p>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <Button asChild className="flex-1 bg-primary text-white h-14 hover:bg-accent">
                    <a href={getWhatsappUrl(product.title)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      طلب عينة فنية
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
