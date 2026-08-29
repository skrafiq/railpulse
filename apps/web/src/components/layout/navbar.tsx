'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Train, Radio, Compass, User, Bookmark, Search } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const savedUser = localStorage.getItem('railpulse_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {}
    }
  }, []);

  const navLinks = [
    { href: '/', label: 'Home', icon: Compass },
    { href: '/trains', label: 'Search Trains', icon: Search },
    { href: '/live-status', label: 'Live Status', icon: Radio },
    { href: '/pnr', label: 'PNR Status', icon: Train },
    { href: '/stations', label: 'Stations', icon: Compass },
    { href: '/my-journeys', label: 'My Journeys', icon: Bookmark },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-[1.01]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rail-800 to-rail-600 text-white shadow-md shadow-rail-700/20">
            <Train className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Rail<span className="text-rail-600">Pulse</span>
              </span>
              <Badge variant="demo" className="text-[10px] py-0 px-1.5">
                DEMO FEED
              </Badge>
            </div>
            <span className="text-[10px] font-medium text-slate-500 tracking-wider uppercase">
              Railway Passenger Platform
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-rail-50 text-rail-800 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                )}
              >
                <Icon className={cn('h-4 w-4', isActive ? 'text-rail-700' : 'text-slate-400')} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth CTA */}
        <div className="flex items-center gap-2">
          {user ? (
            <Link href="/profile">
              <Button variant="secondary" size="sm" className="flex items-center gap-2">
                <User className="h-4 w-4 text-rail-700" />
                <span className="max-w-[120px] truncate">{user.fullName || user.email}</span>
              </Button>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
