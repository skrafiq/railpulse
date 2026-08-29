'use client';

import * as React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api-client';
import { StationSelector } from '@/features/search/station-selector';
import { TrainCard } from '@/features/trains/train-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { TrainSearchResultItem } from '@railpulse/types';
import { ArrowLeftRight, Filter, Search, Train } from 'lucide-react';

function TrainsSearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialFrom = searchParams.get('from') || 'HYB';
  const initialTo = searchParams.get('to') || 'MAS';
  const initialDate = searchParams.get('date') || '2026-08-30';

  const [fromCode, setFromCode] = React.useState(initialFrom);
  const [toCode, setToCode] = React.useState(initialTo);
  const [journeyDate, setJourneyDate] = React.useState(initialDate);

  const [trains, setTrains] = React.useState<TrainSearchResultItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  // Filter States
  const [selectedType, setSelectedType] = React.useState<string>('ALL');
  const [selectedClass, setSelectedClass] = React.useState<string>('ALL');
  const [selectedTimeSlot, setSelectedTimeSlot] = React.useState<string>('ALL');
  const [sortBy, setSortBy] = React.useState<'departure' | 'duration'>('departure');

  const fetchTrains = React.useCallback(async (orig: string, dest: string, date: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await api.get<any>(`/trains/search?origin=${orig}&destination=${dest}&date=${date}`);
      if (res.success && res.data) {
        setTrains(res.data.trains || []);
      } else {
        setError(res.error?.message || 'No trains found for the selected corridor.');
      }
    } catch (e: any) {
      setError(e.message || 'Failed to search trains.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchTrains(fromCode, toCode, journeyDate);
  }, [fetchTrains, fromCode, toCode, journeyDate]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/trains?from=${fromCode}&to=${toCode}&date=${journeyDate}`);
    fetchTrains(fromCode, toCode, journeyDate);
  };

  const handleSwap = () => {
    const temp = fromCode;
    setFromCode(toCode);
    setToCode(temp);
  };

  // Client-side Filter & Sort
  const filteredTrains = React.useMemo(() => {
    return trains
      .filter((t) => {
        if (selectedType !== 'ALL' && t.train.trainType !== selectedType) return false;
        if (selectedClass !== 'ALL' && !t.train.availableClasses.includes(selectedClass as any)) return false;
        if (selectedTimeSlot !== 'ALL') {
          const hour = parseInt(t.originDepartureTime.split(':')[0], 10);
          if (selectedTimeSlot === 'MORNING' && (hour < 6 || hour >= 12)) return false;
          if (selectedTimeSlot === 'AFTERNOON' && (hour < 12 || hour >= 18)) return false;
          if (selectedTimeSlot === 'NIGHT' && hour < 18) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'duration') {
          return a.durationMinutes - b.durationMinutes;
        }
        return a.originDepartureTime.localeCompare(b.originDepartureTime);
      });
  }, [trains, selectedType, selectedClass, selectedTimeSlot, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Top Search Bar */}
      <Card className="border-0 shadow-md bg-white">
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
            <div className="md:col-span-4">
              <StationSelector
                label="From Station"
                value={fromCode}
                onChange={setFromCode}
                placeholder="Enter origin station or code"
              />
            </div>

            <div className="md:col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={handleSwap}
                className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-600 transition-transform active:rotate-180"
                title="Swap Stations"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="md:col-span-4">
              <StationSelector
                label="To Station"
                value={toCode}
                onChange={setToCode}
                placeholder="Enter destination station or code"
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

            <div className="md:col-span-11 flex justify-end pt-2">
              <Button type="submit" size="md">
                <Search className="mr-2 h-4 w-4" />
                Update Search
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Main Grid: Filters Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Filter className="h-4 w-4 text-rail-700" />
                  <span>Filters</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType('ALL');
                    setSelectedClass('ALL');
                    setSelectedTimeSlot('ALL');
                  }}
                  className="text-xs text-rail-700 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Train Type Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Train Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', 'VANDE_BHARAT', 'RAJDHANI', 'SHATABDI', 'SUPERFAST', 'EXPRESS'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedType(t)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
                        selectedType === t
                          ? 'bg-rail-700 text-white border-rail-700 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {t === 'ALL' ? 'All Types' : t.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travel Class Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Class</label>
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', '1A', '2A', '3A', 'SL', '2S', 'CC', 'EC'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedClass(c)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
                        selectedClass === c
                          ? 'bg-rail-700 text-white border-rail-700 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Departure Time Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Departure Time</label>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: 'ALL', label: 'Any Time' },
                    { id: 'MORNING', label: 'Morning (06:00 - 12:00)' },
                    { id: 'AFTERNOON', label: 'Afternoon (12:00 - 18:00)' },
                    { id: 'NIGHT', label: 'Evening / Night (18:00+)' },
                  ].map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot.id)}
                      className={`px-3 py-1.5 text-xs text-left rounded-lg border transition-colors ${
                        selectedTimeSlot === slot.id
                          ? 'bg-rail-50 text-rail-900 border-rail-300 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Header with Counters & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {fromCode} → {toCode}
              </h1>
              <p className="text-xs text-slate-500">
                {isLoading ? 'Searching...' : `${filteredTrains.length} trains found for ${journeyDate}`}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <button
                type="button"
                onClick={() => setSortBy('departure')}
                className={`px-2.5 py-1 rounded-md border ${
                  sortBy === 'departure' ? 'bg-rail-700 text-white font-semibold' : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Departure Time
              </button>
              <button
                type="button"
                onClick={() => setSortBy('duration')}
                className={`px-2.5 py-1 rounded-md border ${
                  sortBy === 'duration' ? 'bg-rail-700 text-white font-semibold' : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Fastest Duration
              </button>
            </div>
          </div>

          {/* Results List */}
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-44 rounded-xl bg-slate-200/70 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <Card className="border-dashed border-2 p-8 text-center">
              <Train className="mx-auto h-10 w-10 text-slate-300 mb-2" />
              <h3 className="font-semibold text-slate-800">No Trains Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">{error}</p>
            </Card>
          ) : filteredTrains.length === 0 ? (
            <Card className="border-dashed border-2 p-8 text-center">
              <Train className="mx-auto h-10 w-10 text-slate-300 mb-2" />
              <h3 className="font-semibold text-slate-800">No Trains Match Filter</h3>
              <p className="text-xs text-slate-500 mt-1">Try relaxing your train type or time slot filters.</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredTrains.map((item) => (
                <TrainCard
                  key={item.train.trainNumber}
                  item={item}
                  originCode={fromCode}
                  destinationCode={toCode}
                  journeyDate={journeyDate}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TrainsSearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
          <div className="h-32 rounded-xl bg-slate-200 animate-pulse" />
          <div className="h-96 rounded-xl bg-slate-200 animate-pulse" />
        </div>
      }
    >
      <TrainsSearchContent />
    </React.Suspense>
  );
}
