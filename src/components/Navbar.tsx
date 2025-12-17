"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Keyboard, Users, ShoppingBag } from "lucide-react"; // Убрали Info
import { clsx } from "clsx";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Builder", href: "/builder", icon: Keyboard },
    { name: "About Us", href: "/about", icon: Users },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Логотип */}
        <Link href="/builder" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black group-hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all">
            CB
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            Clicky<span className="text-blue-500">Builder</span>
          </span>
        </Link>

        {/* Ссылки */}
        <div className="flex gap-1 bg-white/5 p-1 rounded-full border border-white/5">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all",
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Кнопка Store */}
        <button className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white transition-colors">
            <ShoppingBag className="w-5 h-5" />
            <span>Store</span>
        </button>
      </div>
    </nav>
  );
}