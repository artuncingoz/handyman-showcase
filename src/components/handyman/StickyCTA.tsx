"use client";
import { Phone } from "lucide-react";
import { handymanData } from "@/data/handymanConfig";

export default function StickyCTA() {
    return (
        <div className="fixed bottom-0 left-0 w-full z-50 p-4 bg-gradient-to-t from-black via-black/90 to-transparent md:hidden">
            <a
                href={handymanData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded shadow-lg text-lg uppercase tracking-wider transition-colors"
            >
                <Phone className="w-5 h-5 mr-2" />
                Hemen Teklif Al
            </a>
        </div>
    );
}