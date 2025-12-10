"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-40 w-full bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-2xl font-oswald font-bold text-white uppercase">
                    Handyman <span className="text-yellow-500">Showcase</span>
                </Link>
                <div className="flex gap-6">
                    <Link
                        href="/"
                        className={cn("text-sm font-bold uppercase tracking-wide hover:text-yellow-500 transition-colors", pathname === "/" ? "text-yellow-500" : "text-white")}
                    >
                        Ana Sayfa
                    </Link>
                    <Link
                        href="/projects"
                        className={cn("text-sm font-bold uppercase tracking-wide hover:text-yellow-500 transition-colors", pathname === "/projects" ? "text-yellow-500" : "text-white")}
                    >
                        Projeler
                    </Link>
                </div>
            </div>
        </nav>
    );
}