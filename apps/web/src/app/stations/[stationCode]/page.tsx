'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api-client';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  StationModel,
  StationArrivalBoardItem,
  StationDepartureBoardItem,
} from '@railpulse/types';
import {
  MapPin,
  Clock,
  ArrowRight,
  Wifi,
  Utensils,
  Car,
  Armchair,
  Radio,
  CheckCircle2,
  AlertCircle,
  Building2,
  Train,
} from 'lucide-react';

export default function StationDetailsPage() {
  const params = useParams();
  const stationCode = (params.stationCode as string)?.toUpperCase() || 'NDLS';

  const [station, setStation] = React.useState<StationModel | null>(null);
  const [departures, setDepartures] = React.useState<StationDepartureBoardItem[]>([]);
  const [arrivals, setArrivals] = React.useState<StationArrivalBoardItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [stnRes, depRes, arrRes] = await Promise.all([
          api.get<StationModel>(`/stations/${stationCode}`),
          api.get<StationDepartureBoardItem[]>(`/stations/${stationCode}/departures`),
          api.get<StationArrivalBoardItem[]>(`/stations/${stationCode}/arrivals`),
        ]);

        if (stnRes.success && stnRes.data) setStation(stnRes.data);
        if (depRes.success && depRes.data) setDepartures(depRes.data);
        if (arrRes.success && arrRes.data) setArrivals(arrRes.data);
      } catch (e) {
        // Fallback
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [stationCode]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className="h-32 rounded-xl bg-slate-200 animate-pulse" />
        <div className="h-96 rounded-xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Station Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-rail-900 via-rail-800 to-rail-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold tracking-tight">{stationCode}</span>
              <Badge variant="demo" className="text-[10px]">
                LIVE STATION FEED
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-rail-100">{station?.name}</h1>
            <p className="text-xs sm:text-sm text-rail-300 flex items-center gap-1.5 pt-1">
              <MapPin className="h-4 w-4" />
              {station?.city}, {station?.state} • Coordinates: {station?.latitude}, {station?.longitude}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href={`/trains?from=${stationCode}&to=MAS&date=2026-08-30`}>
              <Button variant="secondary" size="md">
                Search Outgoing Trains
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Switchboard Tabs */}
      <Tabs defaultValue="departures">
        <TabsList className="grid grid-cols-3 max-w-md">
          <TabsTrigger value="departures">Departures ({departures.length})</TabsTrigger>
          <TabsTrigger value="arrivals">Arrivals ({arrivals.length})</TabsTrigger>
          <TabsTrigger value="facilities">Amenities & Facilities</TabsTrigger>
        </TabsList>

        {/* Tab 1: Departures Board */}
        <TabsContent value="departures">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-base flex items-center justify-between">
                <span>Today&apos;s Scheduled Departures</span>
                <span className="text-xs font-normal text-slate-400">Live operational timetable</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {departures.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">No departures currently scheduled.</div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {departures.map((dep) => (
                    <div key={dep.trainNumber} className="flex flex-wrap items-center justify-between p-4 hover:bg-slate-50 transition-colors gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-center justify-center rounded-lg bg-rail-50 border border-rail-200 px-3 py-1.5 text-center min-w-[70px]">
                          <span className="text-base font-bold text-rail-900">{dep.scheduledDeparture}</span>
                          <span className="text-[10px] text-slate-400">Sched</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{dep.trainNumber}</span>
                            <span className="font-semibold text-slate-800 text-sm">{dep.trainName}</span>
                          </div>
                          <p className="text-xs text-slate-400">To: {dep.destinationStationName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                            Platform {dep.platformNumber || '-'}
                          </span>
                          <p className="text-xs mt-1 font-medium text-slate-600">
                            Exp: <span className="font-bold">{dep.expectedDeparture}</span>
                          </p>
                        </div>

                        <Badge
                          variant={dep.delayMinutes === 0 ? 'success' : 'warning'}
                          className="text-xs"
                        >
                          {dep.status}
                        </Badge>

                        <Link href={`/live-status?train=${dep.trainNumber}`}>
                          <Button variant="ghost" size="sm" className="text-xs">
                            <Radio className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                            Track
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Arrivals Board */}
        <TabsContent value="arrivals">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-base flex items-center justify-between">
                <span>Today&apos;s Expected Arrivals</span>
                <span className="text-xs font-normal text-slate-400">Live operational timetable</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {arrivals.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">No arrivals currently scheduled.</div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {arrivals.map((arr) => (
                    <div key={arr.trainNumber} className="flex flex-wrap items-center justify-between p-4 hover:bg-slate-50 transition-colors gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-center min-w-[70px]">
                          <span className="text-base font-bold text-emerald-900">{arr.scheduledArrival}</span>
                          <span className="text-[10px] text-slate-400">Sched</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{arr.trainNumber}</span>
                            <span className="font-semibold text-slate-800 text-sm">{arr.trainName}</span>
                          </div>
                          <p className="text-xs text-slate-400">From: {arr.originStationName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                            Platform {arr.platformNumber || '-'}
                          </span>
                          <p className="text-xs mt-1 font-medium text-slate-600">
                            Exp: <span className="font-bold">{arr.expectedArrival}</span>
                          </p>
                        </div>

                        <Badge
                          variant={arr.delayMinutes === 0 ? 'success' : 'warning'}
                          className="text-xs"
                        >
                          {arr.status}
                        </Badge>

                        <Link href={`/live-status?train=${arr.trainNumber}`}>
                          <Button variant="ghost" size="sm" className="text-xs">
                            <Radio className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                            Track
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Facilities */}
        <TabsContent value="facilities">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { key: 'wifi', label: 'High-Speed Wi-Fi', desc: 'Free high-speed station Wi-Fi on all platforms', icon: Wifi },
              { key: 'waitingRoom', label: 'AC Waiting Lounges', desc: 'Executive and general passenger waiting lounges', icon: Armchair },
              { key: 'foodCourt', label: 'Food Courts & Catering', desc: 'IRCTC food plazas, quick service restaurants and snack bars', icon: Utensils },
              { key: 'parking', label: 'Vehicle Parking', desc: '2-wheeler and 4-wheeler parking with 24/7 surveillance', icon: Car },
              { key: 'wheelchairAccessible', label: 'Wheelchair Accessibility', desc: 'Ramps, battery cars, and dedicated escalators', icon: CheckCircle2 },
              { key: 'cloakRoom', label: 'Cloak Rooms & Lockers', desc: 'Luggage storage and locker facilities available', icon: Building2 },
            ].map((fac) => {
              const Icon = fac.icon;
              const isAvailable = Boolean((station?.facilities as any)?.[fac.key]);
              return (
                <Card key={fac.key} className={isAvailable ? 'border-slate-200' : 'opacity-60 bg-slate-50'}>
                  <CardContent className="p-5 flex items-start gap-3">
                    <div className={`p-2.5 rounded-lg ${isAvailable ? 'bg-rail-50 text-rail-700' : 'bg-slate-200 text-slate-400'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-slate-900 text-sm">{fac.label}</h4>
                        <Badge variant={isAvailable ? 'success' : 'secondary'} className="text-[10px] py-0">
                          {isAvailable ? 'Available' : 'Unavailable'}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{fac.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
