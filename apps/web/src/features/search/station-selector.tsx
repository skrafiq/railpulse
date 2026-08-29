'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api-client';
import { MapPin, Check } from 'lucide-react';
import { StationModel } from '@railpulse/types';

interface StationSelectorProps {
  label: string;
  value: string; // Station code, e.g. "HYB"
  onChange: (code: string) => void;
  placeholder?: string;
}

export function StationSelector({ label, value, onChange, placeholder = 'Search station...' }: StationSelectorProps) {
  const [query, setQuery] = React.useState(value);
  const [isOpen, setIsOpen] = React.useState(false);
  const [stations, setStations] = React.useState<StationModel[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setQuery(value);
  }, [value]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (searchTerm: string) => {
    setQuery(searchTerm);
    setIsOpen(true);
    setIsLoading(true);

    try {
      const res = await api.get<StationModel[]>(`/stations/search?q=${encodeURIComponent(searchTerm)}`);
      if (res.success && res.data) {
        setStations(res.data);
      }
    } catch (e) {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (station: StationModel) => {
    onChange(station.code);
    setQuery(`${station.code} - ${station.name}`);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full space-y-1">
      <label className="text-xs font-semibold text-slate-700">{label}</label>
      <Input
        value={query}
        placeholder={placeholder}
        onFocus={() => handleSearch(query)}
        onChange={(e) => handleSearch(e.target.value)}
        icon={<MapPin className="h-4 w-4" />}
      />

      {isOpen && (
        <div className="absolute left-0 z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
          {isLoading ? (
            <div className="p-3 text-center text-xs text-slate-400">Searching stations...</div>
          ) : stations.length === 0 ? (
            <div className="p-3 text-center text-xs text-slate-400">No matching stations found</div>
          ) : (
            stations.map((stn) => {
              const isSelected = stn.code.toUpperCase() === value.toUpperCase();
              return (
                <button
                  key={stn.code}
                  type="button"
                  onClick={() => handleSelect(stn)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors hover:bg-slate-100 ${
                    isSelected ? 'bg-rail-50 text-rail-900 font-semibold' : 'text-slate-700'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">
                      {stn.code} <span className="font-normal text-slate-600">— {stn.name}</span>
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {stn.city}, {stn.state}
                    </span>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-rail-700" />}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
