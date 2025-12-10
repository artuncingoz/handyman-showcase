"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, HardHat, Award } from "lucide-react";
import Link from "next/link";
import { handymanData } from "@/data/handymanConfig";
import BeforeAfterSlider from "@/components/handyman/BeforeAfterSlider";
import ProcessSteps from "@/components/handyman/ProcessSteps";
import StickyCTA from "@/components/handyman/StickyCTA";
import Navbar from "@/components/handyman/Navbar";
import { fadeInUp } from "@/lib/animations";

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const FadeInUpWrapper = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={fadeInUp}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <main className="min-h-screen pb-24 md:pb-0 bg-zinc-950">
      <Navbar />

      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-yellow-500 font-bold tracking-[0.2em] mb-4 uppercase text-sm md:text-base border-b-2 border-yellow-500 inline-block pb-1">
              {handymanData.hero.title}
            </h2>
            <h1 className="text-5xl md:text-8xl font-black text-white font-oswald mb-6 uppercase leading-tight drop-shadow-2xl">
              {handymanData.hero.highlight}
            </h1>
            <p className="text-zinc-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light drop-shadow-md">
              {handymanData.hero.subtitle}
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('contact-section')}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-8 text-lg uppercase tracking-wide transition-all transform hover:-translate-y-1 shadow-lg shadow-yellow-500/20"
              >
                {handymanData.hero.cta}
              </button>
              <Link href="/projects" className="border-2 border-white bg-black/30 backdrop-blur-sm hover:bg-white hover:text-black text-white font-bold py-4 px-8 text-lg uppercase tracking-wide transition-all">
                Projelerimizi Gör
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950 border-y border-zinc-900">
        <div className="container mx-auto px-4">
          <FadeInUpWrapper>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-oswald font-bold text-white uppercase mb-2">
                Nasıl Çalışıyoruz?
              </h2>
              <div className="w-20 h-1 bg-yellow-500 mx-auto" />
            </div>
            <ProcessSteps />
          </FadeInUpWrapper>
        </div>
      </section>

      <section className="py-24 bg-zinc-900" id="portfolio">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm">Seçilmiş İşler</span>
              <h2 className="text-3xl md:text-5xl font-oswald font-bold text-white uppercase mt-2">
                Değişime Tanık Olun
              </h2>
            </div>
            <div className="mt-4 md:mt-0">
              <Link href="/projects" className="text-white hover:text-yellow-500 flex items-center transition-colors font-bold uppercase tracking-wide text-sm">
                Tüm Projeleri İncele <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-16">
            {handymanData.projects.slice(0, 2).map((project, index) => (
              <FadeInUpWrapper key={project.id} delay={index * 0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-8 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <BeforeAfterSlider
                      beforeImage={project.beforeImg}
                      afterImage={project.afterImg}
                    />
                  </div>
                  <div className={`lg:col-span-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="bg-zinc-950 p-8 border border-zinc-800 h-full flex flex-col justify-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-bl-full -mr-10 -mt-10" />
                      <span className="text-yellow-500 text-sm font-bold uppercase tracking-wider mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-oswald font-bold text-white uppercase mb-4">
                        {project.title}
                      </h3>
                      <p className="text-zinc-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <Link href="/projects" className="w-full border border-zinc-700 hover:border-yellow-500 hover:text-yellow-500 text-white py-3 uppercase text-sm font-bold tracking-wider transition-colors text-center block">
                        Detayları İncele
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeInUpWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-yellow-500 text-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-around items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-10 h-10" />
            <div>
              <h4 className="font-oswald font-bold text-xl uppercase">Garantili İşçilik</h4>
              <p className="text-sm font-medium opacity-80">2 Yıl Uygulama Garantisi</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <HardHat className="w-10 h-10" />
            <div>
              <h4 className="font-oswald font-bold text-xl uppercase">Uzman Ekip</h4>
              <p className="text-sm font-medium opacity-80">Sertifikalı Ustalar</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Award className="w-10 h-10" />
            <div>
              <h4 className="font-oswald font-bold text-xl uppercase">Müşteri Memnuniyeti</h4>
              <p className="text-sm font-medium opacity-80">%100 Mutlu Müşteri</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-section" className="py-24 bg-zinc-950 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-2xl shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-oswald font-bold text-white uppercase mb-2">
                Projeniz İçin Teklif Alın
              </h2>
              <p className="text-zinc-400">Aşağıdaki formu doldurun, 24 saat içinde ücretsiz keşif için sizi arayalım.</p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-zinc-500">Ad Soyad</label>
                <input type="text" className="w-full bg-zinc-950 border border-zinc-700 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors rounded" placeholder="Ahmet Yılmaz" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-zinc-500">Telefon</label>
                <input type="tel" className="w-full bg-zinc-950 border border-zinc-700 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors rounded" placeholder="0555 ..." />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs uppercase font-bold text-zinc-500">Hizmet Türü</label>
                <select className="w-full bg-zinc-950 border border-zinc-700 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors rounded">
                  <option>Komple Tadilat</option>
                  <option>Mutfak / Banyo</option>
                  <option>Peyzaj</option>
                  <option>Diğer</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-5 uppercase tracking-widest text-lg transition-colors rounded">
                  Teklifi Gönder
                </button>
                <p className="text-center text-zinc-500 text-xs mt-4">
                  Gönder butonuna basarak kişisel verilerinizin işlenmesini kabul etmiş olursunuz.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950">
        <div className="container mx-auto px-4">
          <FadeInUpWrapper>
            <h2 className="text-center text-3xl font-oswald font-bold text-white uppercase mb-12">
              Müşteri Yorumları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {handymanData.testimonials.map((t) => (
                <div key={t.id} className="bg-zinc-900 p-8 border-l-4 border-yellow-500">
                  <div className="flex text-yellow-500 mb-4">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-300 italic mb-6">&quot;{t.comment}&quot;</p>
                  <div>
                    <h4 className="text-white font-bold font-oswald uppercase">{t.name}</h4>
                    <span className="text-zinc-500 text-sm">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeInUpWrapper>
        </div>
      </section>

      <footer className="bg-black py-8 border-t border-zinc-900 text-center text-zinc-500 text-sm">
        <p>&copy; 2024 The Handyman Showcase. Tüm hakları saklıdır.</p>
      </footer>

      <StickyCTA />
    </main>
  );
}