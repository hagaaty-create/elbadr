
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PROJECTS = [
  {
    title: "فيلا حي النخيل",
    location: "الرياض",
    year: "2023",
    description: "استخدام قشرة الخشب الطبيعي لكسوات الجدران والأبواب الداخلية.",
    image: PlaceHolderImages.find(img => img.id === "project-villa-riyadh")?.imageUrl
  },
  {
    title: "برج الأعمال بجدة",
    location: "جدة",
    year: "2022",
    description: "تزويد المكاتب بألواح خشبية مقاومة للحريق وعازلة للصوت.",
    image: PlaceHolderImages.find(img => img.id === "project-tower-jeddah")?.imageUrl
  },
  {
    title: "مجمع المكاتب الرقمية",
    location: "الدمام",
    year: "2023",
    description: "تصميم وتنفيذ قواطع مكتبية وأثاث هندسي باستخدام ألواح MDF.",
    image: PlaceHolderImages.find(img => img.id === "project-office-dammam")?.imageUrl
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-[#111111] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">مشاريعنا</h1>
          <p className="text-white/60 text-lg">معرض لأهم المشاريع التي تشرفنا بوضع بصمتنا فيها.</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group relative overflow-hidden bg-black aspect-video lg:aspect-[16/9]">
              <Image
                src={project.image || ""}
                alt={project.title}
                fill
                className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                data-ai-hint="luxury villa"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <div className="space-y-2">
                  <span className="text-primary font-bold text-sm">{project.location} | {project.year}</span>
                  <h2 className="text-2xl md:text-3xl font-headline font-bold text-white">{project.title}</h2>
                  <p className="text-white/70 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    {project.description}
                  </p>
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
