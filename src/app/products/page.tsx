
import { MessageCircle, Shapes, Ruler, ShieldAlert, Award, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const PRODUCTS = [
  {
    id: "product-mdf",
    title: "ألواح MDF فاخرة",
    icon: Shapes,
    description: "خشب هندسي ناعم، يسهل عليك الدهان والتشطيب. متوفر بسماكات متنوعة لكل احتياجاتك.",
    dimensions: "1220 × 2440 مم",
    thickness: "12 - 25 مم",
  },
  {
    id: "product-plywood",
    title: "خشب كونتر أصلي",
    icon: Ruler,
    description: "قوة وصلابة ما تمزح، مقاوم للالتواء ومثالي للمطابخ والأبواب الثقيلة.",
    dimensions: "1220 × 2440 مم",
    thickness: "18 مم",
  },
  {
    id: "product-veneer",
    title: "قشرة خشبية طبيعية",
    icon: Award,
    description: "لمسة الطبيعة الفخمة اللي تعطي مظهر أصيل لجدرانك وأثاثك.",
    dimensions: "حسب الطلب",
    thickness: "0.6 مم",
  },
  {
    id: "product-fire-resistant",
    title: "ألواح ضد الحريق",
    icon: ShieldAlert,
    description: "ألواح معالجة خصيصاً للمشاريع الكبيرة لضمان أعلى مستويات الأمان.",
    dimensions: "1220 × 2440 مم",
    thickness: "15 - 18 مم",
  }
];

export default function ProductsPage() {
  const getWhatsappUrl = (productName: string) => `https://wa.me/966500000000?text=مرحباً، استفسار عن منتج: ${productName}`;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="bg-[#0a0a0a] pt-56 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter">مجموعة <span className="text-primary">البدر</span></h1>
          <p className="text-white/60 text-xl font-light">ألواح خشبية هندسية مصنعة بدقة تليق بمشاريعكم الفخمة.</p>
        </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-white border p-12 flex flex-col group hover:shadow-2xl hover:border-primary transition-all duration-500 relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <product.icon className="w-32 h-32 text-black" />
              </div>
              
              <div className="mb-8 relative z-10">
                <product.icon className="w-12 h-12 text-primary" />
              </div>
              
              <div className="space-y-8 flex-1 relative z-10">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">{product.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed font-light">{product.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm border-y py-6">
                  <div>
                    <p className="text-black/40 font-medium mb-1 uppercase tracking-widest text-[10px]">الأبعاد</p>
                    <p className="font-bold">{product.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-black/40 font-medium mb-1 uppercase tracking-widest text-[10px]">السماكة</p>
                    <p className="font-bold">{product.thickness}</p>
                  </div>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <Button asChild className="flex-1 bg-primary text-white h-14 hover:bg-accent rounded-none">
                    <a href={getWhatsappUrl(product.title)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      اطلب عينة الحين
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
