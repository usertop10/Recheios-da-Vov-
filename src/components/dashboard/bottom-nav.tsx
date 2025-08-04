"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, MessageSquare, HelpCircle, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavItem {
  href: string;
  Icon: LucideIcon;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/dashboard', Icon: Home, label: 'Principal' },
  { href: '/dashboard/tambem-quero', Icon: BookOpen, label: 'Também quero' },
  { href: '/dashboard/comunidade', Icon: MessageSquare, label: 'Comunidade' },
  { href: '/dashboard/ajuda', Icon: HelpCircle, label: 'Ajuda' },
  { href: '/dashboard/configuracoes', Icon: Settings, label: 'Configurações' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const activeIndex = navItems.findIndex(item => pathname.startsWith(item.href));

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[80px] bg-white shadow-[0_-2px_8px_rgba(0,0,0,0.05)] flex justify-center items-center z-50">
      <div className="relative w-full max-w-md flex justify-around items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.label}
              className="relative z-10 flex flex-col items-center justify-center gap-1 w-[60px] h-[60px] text-center transition-colors"
            >
              <item.Icon className={`h-6 w-6 transition-colors ${isActive ? 'text-white' : 'text-[#666666]'}`} />
              <span className={`text-xs font-body font-normal transition-colors ${isActive ? 'text-white' : 'text-[#666666]'}`}>{item.label}</span>
            </Link>
          );
        })}
        {activeIndex !== -1 && (
          <motion.div
            className="absolute h-[52px] bg-[#FF1493] rounded-[24px] z-0"
            initial={false}
            animate={{ 
              x: `${activeIndex * (100 / navItems.length)}%`,
              width: `${100 / navItems.length}%`
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{
              left: 0,
              transform: `translateX(${activeIndex * (100 / navItems.length)}%)`
            }}
          />
        )}
      </div>
    </nav>
  );
}
