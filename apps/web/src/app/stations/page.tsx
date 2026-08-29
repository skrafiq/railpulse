'use client';

import * as React from 'react';
import Link from 'next/link';
import { api } from '@/lib/api-client';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StationModel } from '@railpulse/types';
import { Search, MapPin, Wifi, Utensils, Car, Armchair, ArrowRight, ShieldCheck } from 'lucide-react';

export default function StationsDirectoryPage() {
  const [query, setQuery] = React.useState('');
  const [stations, setStations] = React.useState<StationModel[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStations = async () => {
      setIsLoading(true);
      try {
        const res = await api.get<StationModel[]>(`/stations/search?q=${encodeURIComponent(query)}`);
        if (res.success && res.data) {
          setStations(res.data);
        }
      } catch (e) {
        // Fallback
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(fetchStations, 250);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Station Directory & Amenities</h1>
          <p className="text-sm text-slate-500">Search 50+ major railway junctions, platform switchboards, and on-station amenities</p>
        </div>

        <div className="w-full md:w-80">
          <Input
            placeholder="Search by code, city, or name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            icon={<Search className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Grid of Stations */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-40 rounded-xl bg-slate-200/70 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stations.map((stn) => (
            <Card
              key={stn.code}
              className="group border border-slate-200 transition-all hover:border-rail-400 hover:shadow-md"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-slate-900">{stn.code}</span>
                      <Badge variant="secondary" className="text-[10px]">
                        {stn.state}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-800 line-clamp-1">{stn.name}</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" />
                      {stn.city}
                    </p>
                  </div>
                </div>

                {/* Facilities Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stn.facilities?.wifi && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      <Wifi className="h-2.5 w-2.5" /> WiFi
                    </span>
                  )}
                  {stn.facilities?.foodCourt && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      <Utensils className="h-2.5 w-2.5" /> Food
                    </span>
                  )}
                  {stn.facilities?.waitingRoom && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      <Armchair className="h-2.5 w-2.5" /> Lounge
                    </span>
                  )}
                  {stn.facilities?.parking && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      <Car className="h-2.5 w-2.5" /> Parking
                    </span>
                  )}
                  {stn.facilities?.wheelchairAccessible && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      <ShieldCheck className="h-2.5 w-2.5" /> Accessible
                    </span>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Departures & Arrivals</span>
                  <Link href={`/stations/${stn.code}`}>
                    <Button variant="ghost" size="sm" className="text-xs text-rail-700 font-semibold group-hover:translate-x-1 transition-transform">
                      View Board <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
