'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Compass, Search, Radio, Train, Bookmark } from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();

  const items = [
    { href: '/', label: 'Home', icon: Compass },
    { href: '/trains', label: 'Search', icon: Search },
    { href: '/live-status', label: 'Live', icon: Radio },
    { href: '/pnr', label: 'PNR', icon: Train },
    { href: '/my-journeys', label: 'Journeys', icon: Bookmark },
  ];

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <nav className="flex h-16 items-center justify-around px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-1 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors',
                isActive ? 'text-rail-700 font-semibold' : 'text-slate-500 hover:text-slate-900',
              )}
            >
              <Icon className={cn('h-5 w-5', isActive ? 'text-rail-700' : 'text-slate-400')} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
