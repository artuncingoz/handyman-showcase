import { LucideIcon, Search, FileText, Hammer, CheckCircle } from "lucide-react";
import { handymanData } from "@/data/handymanConfig";

const iconMap: { [key: string]: LucideIcon } = {
    Search,
    FileText,
    Hammer,
    CheckCircle,
};

export default function ProcessSteps() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {handymanData.process.map((step, index) => {
                const Icon = iconMap[step.icon];
                return (
                    <div key={step.id} className="relative flex flex-col items-center text-center group">
                        <div className="w-16 h-16 rounded-none bg-zinc-900 border-2 border-yellow-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]">
                            <Icon className="w-8 h-8 text-yellow-500" />
                        </div>
                        {/* Bağlantı Çizgisi (Mobilde gizli, son elemanda gizli) */}
                        {index !== handymanData.process.length - 1 && (
                            <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-zinc-800 -z-10" />
                        )}
                        <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2 font-oswald">
                            {step.id}. {step.title}
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-[200px]">
                            {step.desc}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}