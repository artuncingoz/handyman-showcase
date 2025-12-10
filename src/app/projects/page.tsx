"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/handyman/Navbar";
import BeforeAfterSlider from "@/components/handyman/BeforeAfterSlider";
import ServiceCapabilities from "@/components/handyman/ServiceCapabilities"; // Yeni Bileşen
import StickyCTA from "@/components/handyman/StickyCTA";
import { handymanData } from "@/data/handymanConfig";
import { MapPin, Clock, Wallet } from "lucide-react"; // Wallet'ı şimdi kullanacağız
import { fadeInUp, staggerContainer } from "@/lib/animations"; // Animasyonlar

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <Navbar />

            {/* Header */}
            <section className="py-24 bg-zinc-900 border-b border-zinc-800 relative overflow-hidden">
                {/* Dekoratif Arkaplan */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-500/5 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-4xl md:text-7xl font-oswald font-bold uppercase mb-4"
                    >
                        Projelerimiz
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="text-zinc-400 max-w-2xl mx-auto text-lg"
                    >
                        Her proje bizim için bir imza niteliğindedir. İşçiliğimizi, detaylara verdiğimiz önemi ve dönüşüm gücünü inceleyin.
                    </motion.p>
                </div>
            </section>

            {/* NEW: Capabilities Section */}
            <ServiceCapabilities />

            {/* Projects List */}
            <section className="py-16 container mx-auto px-4 pb-32">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 gap-24"
                >
                    {handymanData.projects.map((project, index) => (
                        <motion.div
                            key={project.id || index} // Index fallback olarak eklendi, ama id tercih edilir
                            variants={fadeInUp}
                            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden p-4 md:p-8 hover:border-zinc-700 transition-colors duration-500"
                        >
                            <div className="flex flex-col xl:flex-row gap-8">

                                {/* Sol: Slider */}
                                <div className="w-full xl:w-2/3 shadow-2xl">
                                    <BeforeAfterSlider beforeImage={project.beforeImg} afterImage={project.afterImg} />
                                </div>

                                {/* Sağ: Detaylar */}
                                <div className="w-full xl:w-1/3 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="bg-yellow-500/10 text-yellow-500 px-3 py-1 text-xs font-bold uppercase rounded border border-yellow-500/20 tracking-wider">
                                                {project.category}
                                            </span>
                                        </div>

                                        <h2 className="text-3xl font-oswald font-bold uppercase mb-4 text-white">
                                            {project.title}
                                        </h2>

                                        <p className="text-zinc-400 mb-8 leading-relaxed">
                                            {project.description}
                                        </p>

                                        {/* Proje Künyesi */}
                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            <div className="bg-zinc-950 p-4 rounded border border-zinc-800 flex flex-col items-center text-center hover:border-yellow-500/30 transition-colors">
                                                <MapPin className="text-yellow-500 w-5 h-5 mb-2" />
                                                <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Lokasyon</span>
                                                <span className="font-bold text-sm text-zinc-200">{project.location}</span>
                                            </div>
                                            <div className="bg-zinc-950 p-4 rounded border border-zinc-800 flex flex-col items-center text-center hover:border-yellow-500/30 transition-colors">
                                                <Clock className="text-yellow-500 w-5 h-5 mb-2" />
                                                <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Süre</span>
                                                <span className="font-bold text-sm text-zinc-200">{project.duration}</span>
                                            </div>
                                            {/* Bütçe Alanı Eklendi */}
                                            <div className="bg-zinc-950 p-4 rounded border border-zinc-800 flex flex-col items-center text-center col-span-2 hover:border-yellow-500/30 transition-colors">
                                                <Wallet className="text-yellow-500 w-5 h-5 mb-2" />
                                                <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Maliyet Ölçeği</span>
                                                <span className="font-bold text-sm text-zinc-200 tracking-widest">{project.cost}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <p className="text-center text-xs text-zinc-500 mb-3 uppercase tracking-wide">Bu proje ilginizi çekti mi?</p>
                                        <motion.a
                                            href={handymanData.contact.whatsappLink}
                                            target="_blank"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="block w-full bg-zinc-100 hover:bg-yellow-500 text-black font-bold text-center py-4 uppercase tracking-wide transition-all rounded shadow-lg"
                                        >
                                            Benzer Bir İş İçin Fiyat Al
                                        </motion.a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            <StickyCTA />
        </div>
    );
}