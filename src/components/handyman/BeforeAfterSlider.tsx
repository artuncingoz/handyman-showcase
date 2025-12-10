"use client";

import { useState } from "react";
import { ReactCompareSlider, ReactCompareSliderImage, ReactCompareSliderHandle } from "react-compare-slider";
import { cn } from "@/lib/utils"; // Utility fonksiyonunu kullandık

interface BeforeAfterProps {
    beforeImage: string;
    afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterProps) {
    // Slider pozisyonunu takip ediyoruz (0 - 100 arası, varsayılan 50)
    const [position, setPosition] = useState(50);

    return (
        <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border-4 border-zinc-800 shadow-2xl relative group">

            {/* ÖNCE ETİKETİ */}
            {/* Mantık: Slider çok sola giderse (<%40), 'Önce' alanı daralır, yazıyı gizle. */}
            <div
                className={cn(
                    "absolute top-4 left-4 z-20 bg-black/70 text-white px-3 py-1 text-sm font-bold uppercase tracking-wider rounded backdrop-blur-sm border border-white/20 transition-opacity duration-300",
                    position < 40 ? "opacity-0" : "opacity-100"
                )}
            >
                Önce
            </div>

            {/* SONRA ETİKETİ */}
            {/* Mantık: Slider çok sağa giderse (>%60), 'Sonra' alanı daralır, yazıyı gizle. */}
            <div
                className={cn(
                    "absolute top-4 right-4 z-20 bg-yellow-500 text-black px-3 py-1 text-sm font-bold uppercase tracking-wider rounded shadow-[0_0_15px_rgba(250,204,21,0.5)] transition-opacity duration-300",
                    position > 60 ? "opacity-0" : "opacity-100"
                )}
            >
                Sonra
            </div>

            <ReactCompareSlider
                // Pozisyon değiştiğinde state'i güncelle
                onPositionChange={(pos) => setPosition(pos)}
                handle={
                    <ReactCompareSliderHandle
                        buttonStyle={{
                            backdropFilter: "blur(5px)",
                            border: 0,
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            color: "#333",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
                        }}
                        linesStyle={{ opacity: 0.8, backgroundColor: "white" }}
                    />
                }
                itemOne={<ReactCompareSliderImage src={beforeImage} alt="Before" />}
                itemTwo={<ReactCompareSliderImage src={afterImage} alt="After" />}
                className="h-full w-full"
            />
        </div>
    );
}