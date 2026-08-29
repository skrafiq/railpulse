'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Train,
  Radio,
  Search,
  ArrowRight,
  ArrowLeftRight,
  Clock,
  AlertCircle,
  CheckCircle2,
  BellRing,
  MapPin,
  Sparkles,
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  // Search tab state
  const [fromStation, setFromStation] = React.useState('HYB');
  const [toStation, setToStation] = React.useState('MAS');
  const [journeyDate, setJourneyDate] = React.useState('2026-08-30');
  const [trainNumber, setTrainNumber] = React.useState('12760');
  const [pnrNumber, setPnrNumber] = React.useState('4528193472');

  const handleSwapStations = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  const handleSearchTrains = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/trains?from=${encodeURIComponent(fromStation)}&to=${encodeURIComponent(toStation)}&date=${journeyDate}`);
  };

  const handleTrackTrain = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/live-status?train=${encodeURIComponent(trainNumber)}`);
  };

  const handleCheckPnr = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/pnr?pnr=${encodeURIComponent(pnrNumber)}`);
  };

  const popularRoutes = [
    { fromCode: 'HYB', fromName: 'Hyderabad', toCode: 'MAS', toName: 'Chennai', trainsCount: 8, duration: '14h 30m' },
    { fromCode: 'NDLS', fromName: 'New Delhi', toCode: 'MMCT', toName: 'Mumbai Central', trainsCount: 12, duration: '15h 50m' },
    { fromCode: 'MMCT', fromName: 'Mumbai', toCode: 'SBC', toName: 'Bengaluru', trainsCount: 6, duration: '22h 15m' },
    { fromCode: 'MAS', fromName: 'Chennai', toCode: 'HYB', toName: 'Hyderabad', trainsCount: 8, duration: '14h 30m' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section with Search Card */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rail-900 via-rail-800 to-rail-900 py-12 px-4 sm:px-6 lg:px-8 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative mx-auto max-w-4xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-rail-700/80 px-3.5 py-1 text-xs font-medium text-rail-100 backdrop-blur border border-rail-500/30">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Intelligent Railway Tracking & Passenger Services</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your journey, <span className="text-rail-300">tracked.</span>
          </h1>
          <p className="text-sm sm:text-base text-rail-200 max-w-2xl mx-auto">
            Live running status, precise delay predictions, station arrivals, and instant PNR tracking in a clean, unified dashboard.
          </p>

          {/* Unified Search Card */}
          <div className="pt-6 text-left">
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur">
              <CardContent className="p-4 sm:p-6">
                <Tabs defaultValue="find-trains">
                  <TabsList className="mb-6">
                    <TabsTrigger value="find-trains" className="flex items-center gap-2">
                      <Search className="h-4 w-4" />
                      <span>Find Trains</span>
                    </TabsTrigger>
                    <TabsTrigger value="live-status" className="flex items-center gap-2">
                      <Radio className="h-4 w-4 text-emerald-600" />
                      <span>Live Status</span>
                    </TabsTrigger>
                    <TabsTrigger value="pnr-status" className="flex items-center gap-2">
                      <Train className="h-4 w-4 text-rail-700" />
                      <span>PNR Status</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* Tab 1: Find Trains */}
                  <TabsContent value="find-trains">
                    <form onSubmit={handleSearchTrains} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
                        <div className="md:col-span-4 space-y-1">
                          <label className="text-xs font-semibold text-slate-700">From Station</label>
                          <Input
                            placeholder="e.g. HYB or Hyderabad"
                            value={fromStation}
                            onChange={(e) => setFromStation(e.target.value)}
                            icon={<MapPin className="h-4 w-4" />}
                            required
                          />
                        </div>

                        <div className="md:col-span-1 flex justify-center pt-4 md:pt-5">
                          <button
                            type="button"
                            onClick={handleSwapStations}
                            className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-600 transition-transform active:rotate-180"
                            title="Swap Stations"
                          >
                            <ArrowLeftRight className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="md:col-span-4 space-y-1">
                          <label className="text-xs font-semibold text-slate-700">To Station</label>
                          <Input
                            placeholder="e.g. MAS or Chennai"
                            value={toStation}
                            onChange={(e) => setToStation(e.target.value)}
                            icon={<MapPin className="h-4 w-4" />}
                            required
                          />
                        </div>

                        <div className="md:col-span-2 space-y-1">
                          <label className="text-xs font-semibold text-slate-700">Journey Date</label>
                          <Input
                            type="date"
                            value={journeyDate}
                            onChange={(e) => setJourneyDate(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">Quick Picks:</span>
                          <button
                            type="button"
                            onClick={() => { setFromStation('NDLS'); setToStation('MMCT'); }}
                            className="hover:text-rail-700 underline"
                          >
                            NDLS → MMCT
                          </button>
                          <span>•</span>
                          <button
                            type="button"
                            onClick={() => { setFromStation('HYB'); setToStation('MAS'); }}
                            className="hover:text-rail-700 underline"
                          >
                            HYB → MAS
                          </button>
                        </div>

                        <Button type="submit" size="lg" className="w-full sm:w-auto">
                          Search Trains
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </form>
                  </TabsContent>

                  {/* Tab 2: Live Train Status */}
                  <TabsContent value="live-status">
                    <form onSubmit={handleTrackTrain} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                        <div className="md:col-span-3 space-y-1">
                          <label className="text-xs font-semibold text-slate-700">Train Number or Name</label>
                          <Input
                            placeholder="e.g. 12760 or Charminar Express"
                            value={trainNumber}
                            onChange={(e) => setTrainNumber(e.target.value)}
                            icon={<Train className="h-4 w-4" />}
                            required
                          />
                        </div>

                        <Button type="submit" size="lg" className="w-full">
                          Track Live Status
                          <Radio className="ml-2 h-4 w-4 text-emerald-300" />
                        </Button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Tracks station progress, expected arrival delays, and platform positions.
                      </p>
                    </form>
                  </TabsContent>

                  {/* Tab 3: PNR Status */}
                  <TabsContent value="pnr-status">
                    <form onSubmit={handleCheckPnr} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                        <div className="md:col-span-3 space-y-1">
                          <label className="text-xs font-semibold text-slate-700">10-Digit PNR Number</label>
                          <Input
                            placeholder="e.g. 4528193472"
                            value={pnrNumber}
                            maxLength={10}
                            onChange={(e) => setPnrNumber(e.target.value.replace(/\D/g, ''))}
                            icon={<Train className="h-4 w-4" />}
                            required
                          />
                        </div>

                        <Button type="submit" size="lg" className="w-full">
                          Check PNR Status
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Displays confirmed/waitlisted status, coach number, berth allocation, and charting readiness.
                      </p>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Today's Railway Operational Pulse */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Today&apos;s Railway Network Pulse</h2>
              <p className="text-xs text-slate-500">Operational overview across active scheduled corridors</p>
            </div>
            <Badge variant="success" className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>94.2% Normal Operations</span>
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-l-4 border-l-emerald-500">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Running On Time</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">1,248</p>
                  <p className="text-[11px] text-emerald-600 mt-0.5">Normal schedules</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-amber-500">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Minor Delays (&lt; 30m)</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">84</p>
                  <p className="text-[11px] text-amber-600 mt-0.5">Recoverable speed runs</p>
                </div>
                <div className="p-3 rounded-full bg-amber-50 text-amber-600">
                  <Clock className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-rose-500">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Major Delays (&gt; 30m)</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">12</p>
                  <p className="text-[11px] text-rose-600 mt-0.5">Track maintenance corridors</p>
                </div>
                <div className="p-3 rounded-full bg-rose-50 text-rose-600">
                  <AlertCircle className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-rail-600">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Active Bulletins</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
                  <p className="text-[11px] text-rail-700 mt-0.5">Platform & route notices</p>
                </div>
                <div className="p-3 rounded-full bg-rail-50 text-rail-700">
                  <BellRing className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Popular Railway Routes */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Popular Corridors</h2>
              <p className="text-xs text-slate-500">Direct Express, Superfast & Vande Bharat express routes</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularRoutes.map((route, idx) => (
              <div
                key={idx}
                onClick={() => router.push(`/trains?from=${route.fromCode}&to=${route.toCode}&date=${journeyDate}`)}
                className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-rail-400 hover:shadow-md"
              >
                <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-2">
                  <span>{route.duration} avg</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {route.trainsCount} Trains
                  </Badge>
                </div>
                <div className="flex items-center justify-between font-semibold text-slate-900 group-hover:text-rail-700 transition-colors">
                  <div>
                    <p className="text-base">{route.fromName}</p>
                    <p className="text-xs text-slate-400">{route.fromCode}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-rail-700 group-hover:translate-x-1 transition-all" />
                  <div className="text-right">
                    <p className="text-base">{route.toName}</p>
                    <p className="text-xs text-slate-400">{route.toCode}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Railway Travel Intelligence & Facilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-rail-800 font-semibold">
                <Train className="h-5 w-5" />
                <h3>Station Facilities & Platform Guides</h3>
              </div>
              <p className="text-sm text-slate-500">
                Explore major junction amenities including WiFi access, AC waiting lounges, wheelchair facilities, cloakrooms, and food courts before arriving.
              </p>
              <div className="pt-2">
                <Button variant="outline" size="sm" onClick={() => router.push('/stations')}>
                  Explore Stations Directory
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-rail-800 font-semibold">
                <BellRing className="h-5 w-5" />
                <h3>Proactive Journey Alerts</h3>
              </div>
              <p className="text-sm text-slate-500">
                Set custom delay thresholds (e.g. &quot;Notify me if delay &gt; 15 mins&quot;) and receive real-time web push or email alerts before boarding.
              </p>
              <div className="pt-2">
                <Button variant="outline" size="sm" onClick={() => router.push('/my-journeys')}>
                  Manage Journey Alerts
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
