import * as React from 'react';
import Link from 'next/link';
import { Train, Shield, AlertTriangle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-20 pt-12 md:pb-12 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rail-700 text-white">
                <Train className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-slate-900">
                Rail<span className="text-rail-600">Pulse</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              A modern, intelligent railway tracking & passenger service platform. Track trains, check live delays, view coach positions, and manage journeys effortlessly.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 p-2.5 rounded-lg border border-amber-200 max-w-md">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                <strong>Demo Mode:</strong> All schedule, running status, and PNR data is served from simulated demo feeds.
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Passenger Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/trains" className="hover:text-rail-700">Find Trains</Link>
              </li>
              <li>
                <Link href="/live-status" className="hover:text-rail-700">Live Train Status</Link>
              </li>
              <li>
                <Link href="/pnr" className="hover:text-rail-700">PNR Enquiry</Link>
              </li>
              <li>
                <Link href="/stations" className="hover:text-rail-700">Station Board & Facilities</Link>
              </li>
            </ul>
          </div>

          {/* Compliance & API */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Platform & Legal</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                <span>Privacy First</span>
              </li>
              <li>
                <a href="http://localhost:4000/api/docs" target="_blank" rel="noreferrer" className="hover:text-rail-700">
                  OpenAPI Documentation
                </a>
              </li>
              <li>
                <span className="text-slate-400">v1.0.0 (Phase 1 Baseline)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} RailPulse Platform. Designed with modern architecture for high-concurrency railway operations.
        </div>
      </div>
    </footer>
  );
}
