import { useState, useEffect, useMemo } from 'react';
import { ChevronDown, Download, QrCode, Eye, Scan } from 'lucide-react';
import { getSavedCodes } from '../../utils/storage';
import { SavedQRCode } from '../../types';

function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

function getYMax(values: number[]) {
  const max = Math.max(...values, 1);
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil((max + step) / step) * step;
}

const DEMO_CODES: SavedQRCode[] = [
  { id: 'demo-birthday', type: 'website', name: 'My Birthday', value: 'https://birthday.example.com', colors: { foreground: '#000', background: '#fff' }, createdAt: new Date(Date.now() - 86400000 * 60).toISOString(), scanCount: 184 },
  { id: 'demo-website', type: 'website', name: 'My Website', value: 'https://mysite.com', colors: { foreground: '#000', background: '#fff' }, createdAt: new Date(Date.now() - 86400000 * 120).toISOString(), scanCount: 527 },
  { id: 'demo-promo', type: 'coupon', name: 'Promo Event', value: 'PROMO2024', colors: { foreground: '#000', background: '#fff' }, createdAt: new Date(Date.now() - 86400000 * 30).toISOString(), scanCount: 93 },
  { id: 'demo-general', type: 'business', name: 'Demo', value: 'https://demo.qr', colors: { foreground: '#000', background: '#fff' }, createdAt: new Date(Date.now() - 86400000 * 90).toISOString(), scanCount: 341 },
];

const OS_ITEMS = [
  { id: 'android', label: 'Android', value: 36.1, color: '#10b981' },
  { id: 'ios', label: 'iOS', value: 29.4, color: '#3b82f6' },
  { id: 'windows', label: 'Windows', value: 21.3, color: '#8b5cf6' },
  { id: 'other', label: 'Other', value: 13.2, color: '#d1d5db' },
];

const COUNTRY_ITEMS = [
  { id: 'us', label: 'United States', value: 16.1, color: '#10b981' },
  { id: 'gh', label: 'Ghana', value: 28.3, color: '#3b82f6' },
  { id: 'uk', label: 'United Kingdom', value: 19.7, color: '#8b5cf6' },
  { id: 'ca', label: 'Canada', value: 14.5, color: '#f59e0b' },
  { id: 'other', label: 'Other', value: 21.4, color: '#d1d5db' },
];

const CITY_ITEMS = [
  { id: 'ny', label: 'New York', value: 9.0, color: '#10b981' },
  { id: 'accra', label: 'Accra', value: 22.5, color: '#3b82f6' },
  { id: 'london', label: 'London', value: 17.3, color: '#8b5cf6' },
  { id: 'toronto', label: 'Toronto', value: 12.1, color: '#f59e0b' },
  { id: 'other', label: 'Other', value: 39.1, color: '#d1d5db' },
];

export const AnalyticsView = () => {
  const [codes, setCodes] = useState<SavedQRCode[]>([]);
  const [useDemo, setUseDemo] = useState(false);
  const [period, setPeriod] = useState('30');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');
  const [selectedQrId, setSelectedQrId] = useState('all');
  const [osFilter, setOsFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');

  const effectiveCodes = useMemo(() => useDemo ? DEMO_CODES : codes, [useDemo, codes]);

  useEffect(() => {
    if (!useDemo) setCodes(getSavedCodes());
  }, [useDemo]);

  const dateRange = useMemo(() => {
    if (period === 'custom' && customStart && customEnd) {
      return { start: new Date(customStart), end: new Date(customEnd) };
    }
    const days = parseInt(period, 10);
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - (days - 1));
    return { start, end };
  }, [period, customStart, customEnd]);

  const dayCount = useMemo(() => {
    const diff = dateRange.end.getTime() - dateRange.start.getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)) + 1);
  }, [dateRange]);

  const filteredCodes = useMemo(() => {
    if (selectedQrId === 'all') return effectiveCodes;
    const demo = DEMO_CODES.find(c => c.id === selectedQrId);
    if (demo) return [demo];
    return effectiveCodes.filter(c => c.id === selectedQrId);
  }, [effectiveCodes, selectedQrId]);

  const totalScans = filteredCodes.reduce((s, c) => s + c.scanCount, 0);
  const totalUnique = Math.round(totalScans * 0.84);

  const scanData = useMemo(() => {
    const shapeBase = [8, 9, 14, 11, 10, 7, 6, 8, 10, 11, 17, 16, 15, 14, 7, 5, 6, 8, 12, 19, 18, 14, 12, 15, 16, 15, 10, 16, 8, 9];
    const shape = dayCount <= 30
      ? shapeBase.slice(-dayCount)
      : Array.from({ length: dayCount }, (_, i) => {
          const v = shapeBase[i % shapeBase.length];
          return v + Math.round(Math.sin(i * 0.5) * 3);
        });
    const sum = shape.reduce((s, v) => s + v, 0);
    return totalScans > 0
      ? shape.map(v => Math.round((totalScans * v) / sum))
      : shape;
  }, [dayCount, totalScans]);

  const uniqueData = useMemo(() => {
    const shapeBase = [7, 8, 12, 9, 8, 6, 5, 7, 8, 9, 14, 13, 13, 12, 6, 4, 5, 7, 10, 16, 15, 12, 10, 13, 13, 13, 8, 13, 7, 8];
    const shape = dayCount <= 30
      ? shapeBase.slice(-dayCount)
      : Array.from({ length: dayCount }, (_, i) => {
          const v = shapeBase[i % shapeBase.length];
          return v + Math.round(Math.sin(i * 0.5) * 3);
        });
    const sum = shape.reduce((s, v) => s + v, 0);
    return totalUnique > 0
      ? shape.map(v => Math.round((totalUnique * v) / sum))
      : shape;
  }, [dayCount, totalUnique]);

  const yMax = useMemo(() => getYMax(scanData), [scanData]);

  const handlePeriodChange = (val: string) => {
    setPeriod(val);
    if (val !== 'custom') {
      setCustomStart('');
      setCustomEnd('');
    }
  };

  const handleCustomStart = (val: string) => {
    setCustomStart(val);
    setPeriod('custom');
  };

  const handleCustomEnd = (val: string) => {
    setCustomEnd(val);
    setPeriod('custom');
  };

  const handleExport = () => {
    if (filteredCodes.length === 0) return;
    const header = 'Name,Type,Value,Created At,Scan Count';
    const rows = filteredCodes.map(c =>
      `"${c.name}","${c.type}","${c.value}","${c.createdAt}",${c.scanCount}`,
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qr-analytics.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const qrOptions = useMemo(() => {
    const opts = [{ value: 'all', label: 'Select all' }];
    DEMO_CODES.forEach(c => opts.push({ value: c.id, label: c.name }));
    effectiveCodes.forEach(c => {
      if (!opts.find(o => o.value === c.id)) opts.push({ value: c.id, label: c.name });
    });
    return opts;
  }, [effectiveCodes]);

  const osOptions = useMemo(() => {
    const opts = [{ value: 'all', label: `All Selected (${OS_ITEMS.length})` }];
    OS_ITEMS.forEach(i => opts.push({ value: i.id, label: i.label }));
    return opts;
  }, []);

  const countryOptions = useMemo(() => {
    const opts = [{ value: 'all', label: `All Selected (${COUNTRY_ITEMS.length})` }];
    COUNTRY_ITEMS.forEach(i => opts.push({ value: i.id, label: i.label }));
    return opts;
  }, []);

  const cityOptions = useMemo(() => {
    const opts = [{ value: 'all', label: `All Selected (${CITY_ITEMS.length})` }];
    CITY_ITEMS.forEach(i => opts.push({ value: i.id, label: i.label }));
    return opts;
  }, []);

  const osData = useMemo(() => {
    if (osFilter === 'all') return OS_ITEMS;
    return OS_ITEMS.filter(i => i.id === osFilter);
  }, [osFilter]);

  const countryData = useMemo(() => {
    if (countryFilter === 'all') return COUNTRY_ITEMS;
    return COUNTRY_ITEMS.filter(i => i.id === countryFilter);
  }, [countryFilter]);

  const cityData = useMemo(() => {
    if (cityFilter === 'all') return CITY_ITEMS;
    return CITY_ITEMS.filter(i => i.id === cityFilter);
  }, [cityFilter]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { if (useDemo) { setUseDemo(false); setCodes(getSavedCodes()); } else { setUseDemo(true); } setSelectedQrId('all'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
              useDemo
                ? 'bg-blue-500 text-white shadow-sm'
                : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Scan size={14} /> Demo
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-medium transition"
          >
            <Download size={14} /> Export info
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-3">
        <FilterDropdown
          label="Period"
          value={period}
          onChange={handlePeriodChange}
          options={[
            { value: '7',  label: 'Last 7 days'  },
            { value: '30', label: 'Last 30 days'  },
            { value: '90', label: 'Last 90 days'  },
            { value: 'custom', label: 'Custom range' },
          ]}
        />
        <div>
          <label className="text-xs text-gray-400 font-medium mb-1 block">Pick a range</label>
          <div className="flex items-center gap-2 px-3 py-[7px] border border-gray-200 rounded-xl bg-white text-sm select-none">
            <input
              type="date"
              value={customStart || (dateRange.start ? toInputDate(dateRange.start) : '')}
              onChange={e => handleCustomStart(e.target.value)}
              className="w-[130px] text-gray-700 outline-none text-xs"
            />
            <span className="text-gray-400">–</span>
            <input
              type="date"
              value={customEnd || (dateRange.end ? toInputDate(dateRange.end) : '')}
              onChange={e => handleCustomEnd(e.target.value)}
              className="w-[130px] text-gray-700 outline-none text-xs"
            />
          </div>
        </div>
        <FilterDropdown
          label="QR code"
          value={selectedQrId}
          onChange={setSelectedQrId}
          options={qrOptions}
        />
        <FilterDropdown
          label="Scans by operating system"
          value={osFilter}
          onChange={setOsFilter}
          options={osOptions}
        />
        <FilterDropdown
          label="Countries"
          value={countryFilter}
          onChange={setCountryFilter}
          options={countryOptions}
        />
        <FilterDropdown
          label="Cities"
          value={cityFilter}
          onChange={setCityFilter}
          options={cityOptions}
        />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          icon={<QrCode size={28} className="text-gray-400" />}
          label="Total QR Codes"
          value={filteredCodes.length}
          borderClass="border-gray-200"
        />
        <StatCard
          icon={<Scan size={28} className="text-blue-500" />}
          label="Total Scans"
          value={totalScans}
          borderClass="border-blue-400"
        />
        <StatCard
          icon={<Eye size={28} className="text-blue-500" />}
          label="Total Unique Scans"
          value={totalUnique}
          borderClass="border-blue-400"
        />
      </div>

      {/* Line chart */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-bold text-gray-900">QR Code Scan Activities</p>
            <div className="flex items-center gap-4 mt-2">
              <Legend color="#3b82f6" label="Scans" />
              <Legend color="#3b82f6" label="Unique Scans" />
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 font-medium">Period</p>
            <p className="text-xs text-gray-600">{formatDate(dateRange.start)} – {formatDate(dateRange.end)}</p>
          </div>
        </div>
        <LineChart data={scanData} uniqueData={uniqueData} yMax={yMax} dayCount={dayCount} dateRange={dateRange} />
      </div>

      {/* Bottom donut charts */}
      <div className="grid grid-cols-3 gap-4">
        <ChartCard title="Scans by operating system" data={osData} />
        <ChartCard title="Scans by country" data={countryData} />
        <ChartCard title="Scans by region/city" data={cityData} />
      </div>
    </div>
  );
};

/* ── FilterDropdown ── */
function FilterDropdown({ label, value, onChange, options }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="text-xs text-gray-400 font-medium mb-1 block">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="appearance-none pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent cursor-pointer min-w-[130px]"
        >
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

/* ── StatCard ── */
function StatCard({ icon, label, value, borderClass }: {
  icon: React.ReactNode;
  label: string;
  value: number;
  borderClass: string;
}) {
  return (
    <div className={`bg-white rounded-2xl border-2 p-5 flex items-center gap-4 shadow-sm ${borderClass}`}>
      <div className="shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-3xl font-bold mt-0.5 text-gray-900">{value}</p>
      </div>
    </div>
  );
}

/* ── Legend ── */
function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

/* ── Line chart ── */
function LineChart({ data, uniqueData, yMax, dayCount, dateRange }: {
  data: number[];
  uniqueData: number[];
  yMax: number;
  dayCount: number;
  dateRange: { start: Date; end: Date };
}) {
  const VW = 800, VH = 200;
  const padL = 32, padT = 10, padR = 10, padB = 30;
  const chartW = VW - padL - padR;
  const chartH = VH - padT - padB;

  const xPos = (i: number) => padL + (i / (dayCount - 1)) * chartW;
  const yPos = (v: number) => padT + chartH * (1 - Math.min(v, yMax) / yMax);

  const makePath = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(v).toFixed(1)}`).join(' ');

  const makeArea = (arr: number[]) =>
    `${makePath(arr)} L ${xPos(dayCount - 1).toFixed(1)} ${(padT + chartH).toFixed(1)} L ${xPos(0).toFixed(1)} ${(padT + chartH).toFixed(1)} Z`;

  const yGridValues: number[] = [];
  const gridStep = Math.max(1, Math.ceil(yMax / 5));
  for (let v = 0; v <= yMax; v += gridStep) {
    yGridValues.push(v);
  }
  if (yGridValues[yGridValues.length - 1] !== yMax) {
    yGridValues.push(yMax);
  }

  const maxXLabels = Math.min(dayCount, 8);
  const labelStep = Math.max(1, Math.floor(dayCount / maxXLabels));
  const xLabelIndices: number[] = [];
  for (let i = 0; i < dayCount; i += labelStep) {
    xLabelIndices.push(i);
  }
  if (xLabelIndices[xLabelIndices.length - 1] !== dayCount - 1) {
    xLabelIndices.push(dayCount - 1);
  }

  const getDayLabel = (daysAgo: number) => {
    const d = new Date(dateRange.end);
    d.setDate(d.getDate() - daysAgo);
    return `${d.toLocaleDateString('en-US', { month: 'short' })} ${d.getDate()}`;
  };

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full h-auto min-w-[480px]" preserveAspectRatio="xMidYMid meet">
        {yGridValues.map(v => (
          <g key={v}>
            <line x1={padL} y1={yPos(v)} x2={VW - padR} y2={yPos(v)} stroke="#f3f4f6" strokeWidth="1" />
            <text x={padL - 5} y={yPos(v) + 4} textAnchor="end" fontSize="9" fill="#9ca3af">{v}</text>
          </g>
        ))}

        <path d={makeArea(uniqueData)} fill="rgba(59,130,246,0.10)" />
        <path d={makeArea(data)}       fill="rgba(59,130,246,0.10)" />

        <path d={makePath(data)}       fill="none" stroke="#3b82f6" strokeWidth="1.8" />

        {xLabelIndices.map(i => (
          <text key={i} x={xPos(i)} y={VH - 4} textAnchor="middle" fontSize="9" fill="#9ca3af">
            {getDayLabel(dayCount - 1 - i)}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ── Donut chart card ── */
function ChartCard({ title, data }: { title: string; data: { label: string; value: number; color: string }[] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
      <p className="font-bold text-gray-900 text-sm">{title}</p>
      <DonutChart data={data} />
    </div>
  );
}

function DonutChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = 50, cy = 50, outerR = 40;
  let cumAngle = -Math.PI / 2;

  const slices = data.map(d => {
    const pct = d.value / total;
    const sweep = pct * 2 * Math.PI;
    const startAngle = cumAngle;
    cumAngle += sweep;
    const endAngle = cumAngle;
    const x1 = cx + outerR * Math.cos(startAngle);
    const y1 = cy + outerR * Math.sin(startAngle);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);
    const largeArc = sweep > Math.PI ? 1 : 0;
    const path = pct > 0.999
      ? `M ${cx + outerR} ${cy} A ${outerR} ${outerR} 0 1 1 ${cx + outerR - 0.001} ${cy} Z`
      : `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
    return { ...d, path, pct: (pct * 100).toFixed(1) };
  });

  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 100 100" className="w-20 h-20 shrink-0">
        {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} />)}
        <circle cx={cx} cy={cy} r={22} fill="white" />
      </svg>
      <div className="space-y-1.5 flex-1 min-w-0">
        {slices.map((s, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-[11px] text-gray-500 flex-1 truncate">{s.label}</span>
            <span className="text-[11px] font-semibold text-gray-700 shrink-0">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
