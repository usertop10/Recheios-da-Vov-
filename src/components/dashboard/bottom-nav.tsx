"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, MessageSquare, Settings, HelpCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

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

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[80px] bg-white shadow-[0_-2px_8px_rgba(0,0,0,0.05)] flex justify-center items-center z-50">
      <div className="w-full max-w-md flex justify-around items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-center transition-all duration-150 w-[70px] h-[60px] rounded-lg",
                isActive
                  ? 'text-primary'
                  : 'text-[#666666] hover:text-primary/80'
              )}
            >
              <item.Icon className={`h-6 w-6 transition-colors`} />
              <span className={`text-xs font-body transition-colors`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
