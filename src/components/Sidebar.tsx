import {
  CloudRain,
  CloudSun,
  LayoutDashboard,
  Thermometer,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import type { ModuleId } from '../types';
import { MODULES } from '../utils/weather';

interface SidebarProps {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const ICONS: Record<ModuleId, React.ReactNode> = {
  overview: <LayoutDashboard className="h-4 w-4" />,
  temperature: <Thermometer className="h-4 w-4" />,
  rainfall: <CloudRain className="h-4 w-4" />,
  'air-quality': <Wind className="h-4 w-4" />,
  'urban-flood': <Waves className="h-4 w-4" />,
  'air-pollution': <Wind className="h-4 w-4" />,
};

export function Sidebar({ active, onSelect, mobileOpen, onCloseMobile }: SidebarProps) {
  const handleSelect = (id: ModuleId) => {
    onSelect(id);
    onCloseMobile();
  };

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/20">
            <CloudSun className="h-5 w-5 text-slate-950" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight text-slate-100">TN Weather Pulse</div>
            <div className="text-[11px] text-slate-400">Live Open-Meteo App</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        <div>
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
              active === 'overview'
                ? 'bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/30'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
            }`}
          >
            {ICONS.overview}
            <span>Weather Overview</span>
          </button>
        </div>

        <div>
          <div className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
            Live Weather Forecasts
          </div>
          <div className="space-y-1">
            {MODULES.filter((m) => m.id !== 'overview').map((mod) => {
              const isActive = active === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelect(mod.id)}
                  className={`group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className={isActive ? 'text-sky-300' : 'text-slate-500 group-hover:text-slate-300'}>
                      {ICONS[mod.id]}
                    </span>
                    <span className="truncate">{mod.shortTitle}</span>
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" title={mod.apiLabel} />
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="border-t border-slate-800/80 bg-slate-950/50 px-4 py-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5 font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          100% Live Open-Meteo API
        </div>
        <p className="mt-1 text-[10px] text-slate-500">
          Forecast, Air Quality &amp; GloFAS Flood feeds. No simulated data.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-slate-800/80 bg-slate-950/60 backdrop-blur-xl lg:block">
        <div className="sticky top-0 h-screen">{content}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="absolute bottom-0 left-0 top-0 w-72 border-r border-slate-800 bg-slate-950 shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
