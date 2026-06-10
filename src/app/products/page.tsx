
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PRODUCTS = [
  {
    id: "product-mdf",
    title: "ألواح MDF فاخرة",
    description: "خشب هندسي أملس، مناسب للدهانات والتشطيبات الدقيقة. متوفر بسماكات متعددة.",
    dimensions: "1220 × 2440 مم",
    thickness: "12 - 25 مم",
    image: PlaceHolderImages.find(img => img.id === "product-mdf")?.imageUrl
  },
  {
    id: "product-plywood",
    title: "ألواح خشب كونتر",
    description: "قوي جداً ومقاوم للالتواء، مثالي للمطابخ والأثاث الثقيل والخزائن.",
    dimensions: "1220 × 2440 مم",
    thickness: "18 مم",
    image: PlaceHolderImages.find(img => img.id === "product-plywood")?.imageUrl
  },
  {
    id: "product-veneer",
    title: "قشرة خشبية طبيعية",
    description: "لمحة طبيعية فاخرة تعطي مظهراً أصيلاً للأثاث والكسوات الجدارية.",
    dimensions: "حسب الطلب",
    thickness: "0.6 مم",
    image: PlaceHolderImages.find(img => img.id === "product-veneer")?.imageUrl
  },
  {
    id: "product-fire-resistant",
    title: "ألواح مقاومة للحريق والرطوبة",
    description: "ألواح معالجة كيميائياً مخصصة للمشاريع الكبيرة والمباني العامة لضمان السلامة.",
    dimensions: "1220 × 2440 مم",
    thickness: "15 - 18 مم",
    image: PlaceHolderImages.find(img => img.id === "product-fire-resistant")?.imageUrl
  }
];

export default function ProductsPage() {
  const getWhatsappUrl = (productName: string) => `https://wa.me/966500000000?text=مرحباً، أرغب في الاستفسار عن منتج: ${productName}`;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#111111] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">منتجاتنا</h1>
          <p className="text-white/60 text-lg">ألواح خشبية هندسية مصنعة بدقة واحترافية.</p>
        </div>
      </section>

      {/* Product List */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-white border shadow-sm flex flex-col lg:flex-row group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-square lg:w-1/2 overflow-hidden bg-muted">
                <Image
                  src={product.image || ""}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint="wood panel"
                />
              </div>
              <div className="p-8 lg:w-1/2 flex flex-col justify-center space-y-6">
                <div>
                  <h2 className="text-2xl font-headline font-bold text-primary mb-3">{product.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm border-y py-4">
                  <div>
                    <p className="text-black/40 font-medium">الأبعاد:</p>
                    <p className="font-bold">{product.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-black/40 font-medium">السماكات:</p>
                    <p className="font-bold">{product.thickness}</p>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <Button asChild className="flex-1 bg-primary text-white rounded-none hover:bg-accent">
                    <a href={getWhatsappUrl(product.title)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      طلب عينة
                    </a>
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-none">التفاصيل</Button>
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
