import { useState, useRef } from 'react';
import { ChevronRight, Upload, X, Apple, Play, Link2, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface AppsFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const loadFile = (onLoad: (url: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => onLoad(ev.target?.result as string);
  reader.readAsDataURL(file);
  e.target.value = '';
};

function SectionHeader({
  title, isOpen, onToggle, icon,
}: { title: string; isOpen: boolean; onToggle: () => void; icon?: React.ReactNode }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
    >
      {icon && (
        <div className="w-11 h-11 border-2 border-gray-200 rounded-full flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1">
        <p className="font-bold text-gray-900 text-[15px]">{title}</p>
      </div>
      <ChevronRight
        size={18}
        className={`text-gray-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
      />
    </button>
  );
}

export const AppsForm = ({ config, onChange }: AppsFormProps) => {
  const [expanded, setExpanded] = useState<string>('App Information');
  const [showIos, setShowIos] = useState(false);
  const [showAndroid, setShowAndroid] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const toggle = (s: string) => setExpanded(prev => prev === s ? '' : s);

  return (
    <div className="space-y-3">

      {/* ── Design ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader title="Design" isOpen={expanded === 'Design'} onToggle={() => toggle('Design')} />
        {expanded === 'Design' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            {/* Color palette swatches */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Color palette</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { s: '#527AC9', e: '#7EC09F' },
                  { s: '#f9fafb', e: '#111827' },
                  { s: '#bfdbfe', e: '#3b82f6' },
                  { s: '#e9d5ff', e: '#111827' },
                  { s: '#6ee7b7', e: '#111827' },
                  { s: '#fbbf24', e: '#111827' },
                ].map(g => {
                  const active = (config.background || '#527AC9') === g.s && (config.backgroundEnd || '#7EC09F') === g.e;
                  return (
                    <button
                      key={`${g.s}-${g.e}`}
                      onClick={() => onChange({ ...config, background: g.s, backgroundEnd: g.e })}
                      className={`flex rounded-lg overflow-hidden border-2 transition h-10 w-16 shrink-0 ${active ? 'border-green-500' : 'border-transparent hover:border-gray-300'}`}
                    >
                      <div className="flex-1" style={{ backgroundColor: g.s }} />
                      <div className="flex-1" style={{ backgroundColor: g.e }} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary / swap / Secondary */}
            <div className="flex items-end gap-3">
              {/* Primary color */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary color</label>
                <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#527AC9' }}>
                    <Pencil size={13} className="text-white" />
                  </div>
                  <span className="text-sm text-gray-700 flex-1">{config.background || '#527AC9'}</span>
                  <input
                    type="color"
                    value={config.background || '#527AC9'}
                    onChange={e => onChange({ ...config, background: e.target.value })}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Swap button */}
              <button
                onClick={() => onChange({ ...config, background: config.backgroundEnd || '#7EC09F', backgroundEnd: config.background || '#527AC9' })}
                className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
              >
                <ArrowLeftRight size={15} className="text-green-500" />
              </button>

              {/* Secondary color */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#7EC09F' }}>
                    <Pencil size={13} className="text-white" />
                  </div>
                  <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#7EC09F'}</span>
                  <input
                    type="color"
                    value={config.backgroundEnd || '#7EC09F'}
                    onChange={e => onChange({ ...config, backgroundEnd: e.target.value })}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── App Information ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader title="App Information" isOpen={expanded === 'App Information'} onToggle={() => toggle('App Information')} />
        {expanded === 'App Information' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">App Name</label>
                <input
                  type="text"
                  placeholder="My App"
                  value={config.appName || ''}
                  onChange={(e) => onChange({ ...config, appName: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Developer Company</label>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={config.developer || ''}
                  onChange={(e) => onChange({ ...config, developer: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">App Logo</label>
              {config.appLogoUrl ? (
                <div className="flex items-center gap-3">
                  <img
                    src={config.appLogoUrl}
                    alt="App logo"
                    className="w-14 h-14 object-contain border border-gray-200 rounded-xl p-1 bg-gray-50 shrink-0"
                  />
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => logoInputRef.current?.click()}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => onChange({ ...config, appLogoUrl: '' })}
                      className="px-3 py-1.5 border border-red-200 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 transition flex items-center gap-1"
                    >
                      <X size={11} /> Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => logoInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-gray-300 rounded-xl py-5 flex flex-col items-center gap-1.5 hover:border-blue-400 transition text-gray-400 hover:text-blue-500"
                >
                  <Upload size={20} />
                  <span className="text-xs font-medium">Upload app logo</span>
                  <span className="text-[11px] text-gray-400">PNG, JPG, SVG</span>
                </button>
              )}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={loadFile((url) => onChange({ ...config, appLogoUrl: url }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                placeholder="Describe your app..."
                value={config.appDescription || ''}
                onChange={(e) => onChange({ ...config, appDescription: e.target.value })}
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
              <input
                type="url"
                placeholder="https://example.com"
                value={config.website || ''}
                onChange={(e) => onChange({ ...config, website: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}
      </div>

      {/* ── Links to Different Platforms ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader
          title="Links to Different Platforms"
          isOpen={expanded === 'Links to Different Platforms'}
          onToggle={() => toggle('Links to Different Platforms')}
          icon={<Link2 size={19} className="text-gray-500" strokeWidth={1.5} />}
        />
        {expanded === 'Links to Different Platforms' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-3 pt-4">
            <div className="flex gap-3">
              <button
                onClick={() => setShowIos(prev => !prev)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold text-sm transition ${
                  showIos || config.iosUrl
                    ? 'border-gray-800 bg-gray-50 text-gray-800'
                    : 'border-gray-200 text-gray-400 hover:border-gray-300'
                }`}
              >
                <Apple size={16} />
                App Store
              </button>
              <button
                onClick={() => setShowAndroid(prev => !prev)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold text-sm transition ${
                  showAndroid || config.androidUrl
                    ? 'border-gray-800 bg-gray-50 text-gray-800'
                    : 'border-gray-200 text-gray-400 hover:border-gray-300'
                }`}
              >
                <Play size={16} />
                Google Play
              </button>
            </div>

            {(showIos || config.iosUrl) && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <Apple size={18} className="text-gray-600" />
                </div>
                <div className="flex-1">
                  <input
                    type="url"
                    placeholder="https://apps.apple.com/app/..."
                    value={config.iosUrl || ''}
                    onChange={(e) => onChange({ ...config, iosUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {(showAndroid || config.androidUrl) && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <Play size={18} className="text-gray-600" />
                </div>
                <div className="flex-1">
                  <input
                    type="url"
                    placeholder="https://play.google.com/store/apps/details?id=..."
                    value={config.androidUrl || ''}
                    onChange={(e) => onChange({ ...config, androidUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Fonts ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader title="Fonts" isOpen={expanded === 'Fonts'} onToggle={() => toggle('Fonts')} />
        {expanded === 'Fonts' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
              <select
                value={config.fontFamily || 'Inter'}
                onChange={(e) => onChange({ ...config, fontFamily: e.target.value })}
                className={inputClass}
              >
                <option value="Inter">Inter</option>
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Georgia">Georgia</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Courier New">Courier New</option>
                <option value="Verdana">Verdana</option>
                <option value="Trebuchet MS">Trebuchet MS</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* ── Welcome Screen ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader title="Welcome Screen" isOpen={expanded === 'Welcome Screen'} onToggle={() => toggle('Welcome Screen')} />
        {expanded === 'Welcome Screen' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">QR Code Name</label>
              <input
                type="text"
                placeholder="My QR Code"
                value={config.qrName || ''}
                onChange={(e) => onChange({ ...config, qrName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="text"
                placeholder="Optional password"
                value={config.welcomePassword || ''}
                onChange={(e) => onChange({ ...config, welcomePassword: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Folder</label>
              <input
                type="text"
                placeholder="Folder name"
                value={config.folder || ''}
                onChange={(e) => onChange({ ...config, folder: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
