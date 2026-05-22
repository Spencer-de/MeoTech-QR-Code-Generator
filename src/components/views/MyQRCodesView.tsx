import { useState, useEffect } from 'react';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import { Plus, Trash2, Download, Search, ChevronDown, FolderPlus, Folder, X, Check } from 'lucide-react';
import { getSavedCodes, deleteSavedCode } from '../../utils/storage';
import { SavedQRCode } from '../../types';
import { QR_TYPES } from '../../constants/qrTypes';

interface QRFolder {
  id: string;
  name: string;
}

interface MyQRCodesViewProps {
  onCreateNew: () => void;
}

type SortKey = 'recent' | 'oldest' | 'name' | 'scans';
type StatusFilter = 'all' | 'active' | 'inactive';

export const MyQRCodesView = ({ onCreateNew }: MyQRCodesViewProps) => {
  const [codes, setCodes] = useState<SavedQRCode[]>([]);
  const [folders, setFolders] = useState<QRFolder[]>([]);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>('recent');
  const [quantity, setQuantity] = useState(10);

  const refresh = () => { setCodes(getSavedCodes()); };

  useEffect(() => {
    refresh();
  }, []);

  const handleDelete = (id: string) => {
    deleteSavedCode(id);
    refresh();
  };

  const handleDownload = (code: SavedQRCode) => {
    const container = document.getElementById(`qr-lib-${code.id}`);
    const svg = container?.querySelector('svg');
    if (!svg) return;
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${code.name.replace(/\s+/g, '-')}-qr.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateFolder = () => {
    const name = newFolderName.trim() || `My Folder ${folders.length + 1}`;
    setFolders(prev => [...prev, { id: Date.now().toString(), name }]);
    setNewFolderName('');
    setCreatingFolder(false);
  };

  const handleDeleteFolder = (id: string) => {
    setFolders(prev => prev.filter(f => f.id !== id));
  };

  const filtered = codes
    .filter(c => search ? c.name.toLowerCase().includes(search.toLowerCase()) || c.type.includes(search.toLowerCase()) : true)
    .filter(c => typeFilter.length > 0 ? typeFilter.includes(c.type) : true)
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'scans') return b.scanCount - a.scanCount;
      return 0;
    })
    .slice(0, quantity);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My QR Codes</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCreatingFolder(true)}
            className="flex items-center gap-2 px-4 py-2.5 border-2 border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50 rounded-xl text-sm font-semibold transition"
          >
            <FolderPlus size={16} /> New Folder
          </button>
          <button
            onClick={onCreateNew}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
          >
            <Plus size={16} /> Create QR Code
          </button>
        </div>
      </div>

      {/* My Folders */}
      <div>
        <p className="text-sm font-semibold text-gray-500 mb-3">My Folders</p>
        <div className="flex flex-wrap gap-3">
          {/* New Folder card */}
          {creatingFolder ? (
            <div className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-blue-400 rounded-xl bg-blue-50 min-w-[140px]">
              <input
                autoFocus
                value={newFolderName}
                onChange={e => setNewFolderName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleCreateFolder(); if (e.key === 'Escape') setCreatingFolder(false); }}
                placeholder="Folder name"
                className="flex-1 text-sm bg-transparent focus:outline-none text-blue-700 placeholder-blue-300 w-24"
              />
              <button onClick={handleCreateFolder} className="text-blue-600 hover:text-blue-700">
                <Check size={14} />
              </button>
              <button onClick={() => setCreatingFolder(false)} className="text-gray-400 hover:text-gray-600">
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setCreatingFolder(true)}
              className="flex flex-col items-center justify-center gap-1.5 w-32 h-24 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition group"
            >
              <div className="w-9 h-9 rounded-full border-2 border-dashed border-gray-300 group-hover:border-blue-400 flex items-center justify-center transition">
                <FolderPlus size={18} className="text-gray-300 group-hover:text-blue-500 transition" />
              </div>
              <span className="text-xs font-semibold text-gray-400 group-hover:text-blue-500 transition">New Folder</span>
            </button>
          )}

          {/* Existing folders */}
          {folders.map(folder => (
            <div key={folder.id} className="relative flex flex-col items-center justify-center gap-1.5 w-32 h-24 border-2 border-gray-200 rounded-xl bg-white hover:shadow-sm transition group cursor-pointer">
              <Folder size={28} className="text-blue-400" />
              <span className="text-xs font-semibold text-gray-600 truncate max-w-[100px] px-2">{folder.name}</span>
              <button
                onClick={() => handleDeleteFolder(folder.id)}
                className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition text-gray-300 hover:text-red-400"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-3">
        {/* Search */}
        <div className="flex-1 min-w-[180px]">
          <label className="text-xs text-gray-400 font-medium mb-1 block">My QR Codes</label>
          <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-xl bg-white focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search..."
              className="flex-1 text-sm bg-transparent focus:outline-none text-gray-700 placeholder-gray-300"
            />
          </div>
        </div>

        <SelectFilter
          label="QR Code Status"
          value={status}
          onChange={v => setStatus(v as StatusFilter)}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
          ]}
        />

        <MultiSelectFilter
          label="QR Code Types"
          selected={typeFilter}
          onChange={setTypeFilter}
          options={QR_TYPES.map(t => ({ value: t.id, label: t.name }))}
        />

        <SelectFilter
          label="Sort by"
          value={sortBy}
          onChange={v => setSortBy(v as SortKey)}
          options={[
            { value: 'recent', label: 'Most Recent' },
            { value: 'oldest', label: 'Oldest' },
            { value: 'name', label: 'Name A–Z' },
            { value: 'scans', label: 'Most Scanned' },
          ]}
        />

        <SelectFilter
          label="Quantity"
          value={String(quantity)}
          onChange={v => setQuantity(Number(v))}
          options={[
            { value: '10', label: '10' },
            { value: '25', label: '25' },
            { value: '50', label: '50' },
            { value: '9999', label: 'All' },
          ]}
        />
      </div>

      {/* QR codes grid / empty state */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm py-20 flex flex-col items-center gap-5">
          <EmptyIllustration />
          <div className="text-center space-y-1">
            <p className="font-semibold text-gray-600">There are no QR codes to show...</p>
            {codes.length === 0 && (
              <p className="text-sm text-gray-400">Create your first QR code and save it to your library.</p>
            )}
          </div>
          {codes.length === 0 && (
            <button
              onClick={onCreateNew}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
            >
              <Plus size={15} /> Create QR Code
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(code => (
            <div key={code.id} className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition">
              <div id={`qr-lib-${code.id}`} className="flex justify-center">
                <QRCode
                  value={code.value}
                  size={90}
                  fgColor={code.colors.foreground}
                  bgColor={code.colors.background}
                  level="M"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{code.name}</p>
                <p className="text-[11px] text-gray-400 capitalize mt-0.5">{code.type}</p>
                <p className="text-[10px] text-gray-300 mt-0.5">{new Date(code.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleDownload(code)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-[11px] font-medium text-gray-600 transition"
                >
                  <Download size={12} /> SVG
                </button>
                <button
                  onClick={() => handleDelete(code.id)}
                  className="flex items-center justify-center p-2 bg-red-50 hover:bg-red-100 rounded-lg text-red-400 transition"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── SelectFilter (single-select) ── */
function SelectFilter({ label, value, onChange, options }: {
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
          className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent cursor-pointer"
        >
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

/* ── MultiSelectFilter ── */
function MultiSelectFilter({ label, selected, onChange, options }: {
  label: string;
  selected: string[];
  onChange: (v: string[]) => void;
  options: { value: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter(v => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  const displayLabel = selected.length === 0
    ? 'All Types'
    : selected.length === 1
      ? options.find(o => o.value === selected[0])?.label || selected[0]
      : `${selected.length} selected`;

  return (
    <div className="relative">
      <label className="text-xs text-gray-400 font-medium mb-1 block">{label}</label>
      <button
        onClick={() => setOpen(!open)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className={`flex items-center justify-between gap-2 pl-3 pr-2 py-2.5 border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent min-w-[140px] w-full ${
          selected.length > 0 ? 'border-blue-400 text-blue-700' : 'border-gray-200 text-gray-700'
        }`}
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown size={13} className="text-gray-400 shrink-0" />
      </button>
      {open && (
        <div className="absolute z-20 top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg p-2 max-h-60 overflow-y-auto">
          {options.map(o => {
            const isSelected = selected.includes(o.value);
            return (
              <button
                key={o.value}
                onClick={() => toggle(o.value)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
                  isSelected ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition ${
                  isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
                }`}>
                  {isSelected && <Check size={10} className="text-white" strokeWidth={3} />}
                </div>
                <span>{o.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Empty state illustration (SVG) ── */
function EmptyIllustration() {
  return (
    <svg width="160" height="130" viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Monitor */}
      <rect x="20" y="15" width="120" height="80" rx="6" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="2" />
      <rect x="20" y="15" width="120" height="12" rx="6" fill="#e5e7eb" />
      <rect x="65" y="95" width="30" height="12" rx="2" fill="#e5e7eb" />
      <rect x="45" y="107" width="70" height="6" rx="3" fill="#e5e7eb" />
      {/* Screen content */}
      <rect x="35" y="37" width="90" height="50" rx="4" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      {/* QR icon in screen */}
      <rect x="55" y="45" width="20" height="20" rx="2" fill="#dbeafe" />
      <rect x="58" y="48" width="6" height="6" rx="1" fill="#3b82f6" />
      <rect x="66" y="48" width="6" height="6" rx="1" fill="#3b82f6" />
      <rect x="58" y="56" width="6" height="6" rx="1" fill="#3b82f6" />
      <rect x="66" y="56" width="3" height="3" rx="0.5" fill="#3b82f6" />
      <rect x="70" y="56" width="3" height="3" rx="0.5" fill="#3b82f6" />
      {/* "NO QR CODE FOUND" text placeholder */}
      <rect x="82" y="48" width="35" height="4" rx="2" fill="#e5e7eb" />
      <rect x="82" y="55" width="28" height="4" rx="2" fill="#e5e7eb" />
      <rect x="82" y="62" width="32" height="4" rx="2" fill="#e5e7eb" />
      {/* Person silhouette */}
      <circle cx="128" cy="75" r="10" fill="#9ca3af" />
      <path d="M110 110 Q118 90 128 88 Q138 90 146 110" fill="#9ca3af" />
      {/* Arm pointing */}
      <line x1="118" y1="92" x2="105" y2="78" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
