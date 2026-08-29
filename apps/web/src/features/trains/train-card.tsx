'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrainSearchResultItem, RunningDay } from '@railpulse/types';
import { Clock, ArrowRight, Radio, Eye, Bookmark, Train } from 'lucide-react';

interface TrainCardProps {
  item: TrainSearchResultItem;
  originCode: string;
  destinationCode: string;
  journeyDate: string;
}

const ALL_DAYS = [
  { key: RunningDay.MON, label: 'M' },
  { key: RunningDay.TUE, label: 'T' },
  { key: RunningDay.WED, label: 'W' },
  { key: RunningDay.THU, label: 'T' },
  { key: RunningDay.FRI, label: 'F' },
  { key: RunningDay.SAT, label: 'S' },
  { key: RunningDay.SUN, label: 'S' },
];

export function TrainCard({ item, originCode, destinationCode, journeyDate }: TrainCardProps) {
  const { train, originDepartureTime, destinationArrivalTime, durationFormatted, runsToday } = item;
  const [isSaved, setIsSaved] = React.useState(false);

  const getTypeVariant = (type: string) => {
    switch (type) {
      case 'VANDE_BHARAT':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'RAJDHANI':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'SHATABDI':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'SUPERFAST':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const handleSaveToggle = () => {
    setIsSaved(!isSaved);
  };

  return (
    <Card className="overflow-hidden border border-slate-200 shadow-sm transition-all hover:border-rail-400 hover:shadow-md">
      <CardContent className="p-5 space-y-4">
        {/* Top Header: Train Info & Tags */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rail-50 text-rail-700">
              <Train className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-base">{train.trainNumber}</span>
                <span className="font-semibold text-slate-800 text-base">— {train.name}</span>
              </div>
              <p className="text-xs text-slate-400">
                {train.sourceStation?.name || originCode} → {train.destinationStation?.name || destinationCode}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getTypeVariant(train.trainType)}`}>
              {train.trainType.replace('_', ' ')}
            </span>
            {runsToday ? (
              <Badge variant="success" className="text-[11px]">
                Runs on {journeyDate}
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-[11px] text-slate-400">
                Does not run on date
              </Badge>
            )}
          </div>
        </div>

        {/* Middle Section: Times, Duration, Stations */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center py-1">
          {/* Departure */}
          <div>
            <span className="text-xs text-slate-400 font-medium">Departure</span>
            <p className="text-2xl font-bold text-slate-900">{originDepartureTime}</p>
            <p className="text-xs font-semibold text-rail-800">{originCode}</p>
          </div>

          {/* Duration Indicator */}
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
              <Clock className="h-3.5 w-3.5" />
              {durationFormatted}
            </span>
            <div className="relative my-1.5 flex w-full items-center justify-center">
              <div className="h-[2px] w-full bg-slate-200" />
              <div className="absolute h-2 w-2 rounded-full bg-rail-600" />
            </div>
            <span className="text-[11px] text-slate-400">{item.distanceKm} km</span>
          </div>

          {/* Arrival */}
          <div className="sm:text-right">
            <span className="text-xs text-slate-400 font-medium">Arrival</span>
            <div className="flex items-baseline gap-1 sm:justify-end">
              <p className="text-2xl font-bold text-slate-900">{destinationArrivalTime}</p>
              {item.dayOffset > 0 && (
                <span className="text-xs font-bold text-amber-600">+{item.dayOffset}d</span>
              )}
            </div>
            <p className="text-xs font-semibold text-rail-800">{destinationCode}</p>
          </div>
        </div>

        {/* Running Days & Available Classes */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          {/* Running Days */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-medium mr-1">Runs:</span>
            {ALL_DAYS.map((d) => {
              const runs = train.runsOnDays.includes(d.key);
              return (
                <span
                  key={d.key}
                  className={`flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold ${
                    runs ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-300'
                  }`}
                  title={`${d.key}: ${runs ? 'Yes' : 'No'}`}
                >
                  {d.label}
                </span>
              );
            })}
          </div>

          {/* Classes */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-medium mr-1">Classes:</span>
            {train.availableClasses.map((cls) => (
              <span key={cls} className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-200">
                {cls}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSaveToggle}
            className={`text-xs ${isSaved ? 'text-rail-700 font-semibold' : 'text-slate-500'}`}
          >
            <Bookmark className={`mr-1.5 h-3.5 w-3.5 ${isSaved ? 'fill-rail-700' : ''}`} />
            {isSaved ? 'Saved' : 'Save Train'}
          </Button>

          <div className="flex items-center gap-2">
            <Link href={`/live-status?train=${train.trainNumber}`}>
              <Button variant="secondary" size="sm" className="text-xs">
                <Radio className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                Track Live
              </Button>
            </Link>

            <Link href={`/trains/${train.trainNumber}`}>
              <Button size="sm" className="text-xs">
                <Eye className="mr-1.5 h-3.5 w-3.5" />
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
