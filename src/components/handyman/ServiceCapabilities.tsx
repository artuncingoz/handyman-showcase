"use client";

import { motion } from "framer-motion";
import { LucideIcon, Paintbrush, Shovel, Wrench, CheckCircle2 } from "lucide-react";
import { handymanData } from "@/data/handymanConfig";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const iconMap: { [key: string]: LucideIcon } = {
    Paintbrush: Paintbrush,
    Shovel: Shovel,
    Wrench: Wrench
};

export default function ServiceCapabilities() {
    return (
        <section className="py-20 bg-zinc-900">
            <div className="container mx-auto px-4">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeInUp}
                    className="text-center mb-16"
                >
                    <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm">Hizmet Kapsamımız</span>
                    <h2 className="text-3xl md:text-5xl font-oswald font-bold text-white uppercase mt-2">
                        Uzmanlık Alanlarımız
                    </h2>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto mt-4" />
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {handymanData.capabilities.map((cap) => {
                        const Icon = iconMap[cap.icon];

                        return (
                            <motion.div
                                key={cap.id}
                                variants={fadeInUp}
                                className="bg-zinc-950 border border-zinc-800 p-8 rounded-xl group hover:border-yellow-500/50 transition-colors duration-300 relative overflow-hidden"
                            >
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl group-hover:bg-yellow-500/10 transition-colors" />

                                <div className="w-14 h-14 bg-zinc-900 border border-zinc-700 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-7 h-7 text-yellow-500" />
                                </div>

                                <h3 className="text-2xl font-oswald font-bold text-white uppercase mb-3">
                                    {cap.title}
                                </h3>
                                <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                                    {cap.description}
                                </p>

                                <ul className="space-y-3">
                                    {cap.items.map((item, idx) => (
                                        <li key={idx} className="flex items-center text-zinc-300 text-sm group-hover:text-white transition-colors">
                                            <CheckCircle2 className="w-4 h-4 text-yellow-500 mr-3 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}