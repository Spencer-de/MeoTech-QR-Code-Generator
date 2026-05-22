import { useRef, useState } from 'react';
import { Upload, X, Plus, Trash2, ChevronRight } from 'lucide-react';
import type { BasicInfo, SocialLink, CustomLink } from '../types';
import type { DotType, CornerDotType, CornerSquareType } from 'qr-code-styling';
import { type FrameStyle } from './StyledQR';
import * as Icons from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { SOCIAL_PLATFORMS } from '../constants/socialPlatforms';

interface QRCustomizerProps {
  colors: { foreground: string; background: string };
  onColorsChange: (c: { foreground: string; background: string }) => void;
  errorCorrection: 'L' | 'M' | 'Q' | 'H';
  onErrorCorrectionChange: (l: 'L' | 'M' | 'Q' | 'H') => void;
  qrLogoUrl: string;
  onQrLogoChange: (url: string) => void;
  basicInfo: BasicInfo;
  onBasicInfoChange: (info: BasicInfo) => void;
  socialLinks: SocialLink[];
  onSocialLinksChange: (links: SocialLink[]) => void;
  customLinks: CustomLink[];
  onCustomLinksChange: (links: CustomLink[]) => void;
  dotType: DotType;
  onDotTypeChange: (t: DotType) => void;
  cornerSquareType: CornerSquareType;
  onCornerSquareTypeChange: (t: CornerSquareType) => void;
  cornerDotType: CornerDotType;
  onCornerDotTypeChange: (t: CornerDotType) => void;
  frameStyle: FrameStyle;
  onFrameStyleChange: (f: FrameStyle) => void;
}

function SectionHeader({
  icon, title, isOpen, onToggle,
}: { icon: string; title: string; isOpen: boolean; onToggle: () => void }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[icon];
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
    >
      <div className="w-11 h-11 border-2 border-gray-200 rounded-full flex items-center justify-center shrink-0">
        {Icon && <Icon size={19} className="text-gray-500" strokeWidth={1.5} />}
      </div>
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

const loadFile = (onLoad: (url: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => onLoad(ev.target?.result as string);
  reader.readAsDataURL(file);
  e.target.value = '';
};

const inputClass = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition';

export const QRCustomizer = ({
  colors, onColorsChange,
  errorCorrection, onErrorCorrectionChange,
  qrLogoUrl, onQrLogoChange,
  basicInfo, onBasicInfoChange,
  socialLinks, onSocialLinksChange,
  customLinks, onCustomLinksChange,
  dotType, onDotTypeChange,
  cornerSquareType, onCornerSquareTypeChange,
  cornerDotType, onCornerDotTypeChange,
  frameStyle, onFrameStyleChange,
}: QRCustomizerProps) => {
  const [expanded, setExpanded] = useState<string>('Design');
  const qrLogoRef = useRef<HTMLInputElement>(null);
  const profileImgRef = useRef<HTMLInputElement>(null);

  const toggle = (s: string) => setExpanded(prev => prev === s ? '' : s);

  const addSocial = () =>
    onSocialLinksChange([...socialLinks, { id: Date.now().toString(), platform: 'instagram', url: '' }]);

  const removeSocial = (id: string) =>
    onSocialLinksChange(socialLinks.filter(l => l.id !== id));

  const updateSocial = (id: string, field: 'platform' | 'url', value: string) =>
    onSocialLinksChange(socialLinks.map(l => l.id === id ? { ...l, [field]: value } : l));

  const addLink = () =>
    onCustomLinksChange([...customLinks, { id: Date.now().toString(), title: '', url: '' }]);

  const removeLink = (id: string) =>
    onCustomLinksChange(customLinks.filter(l => l.id !== id));

  const updateLink = (id: string, field: 'title' | 'url', value: string) =>
    onCustomLinksChange(customLinks.map(l => l.id === id ? { ...l, [field]: value } : l));

  return (
    <div className="space-y-3">

      {/* ── Design ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Palette" title="Design" isOpen={expanded === 'Design'} onToggle={() => toggle('Design')} />
        {expanded === 'Design' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-5 pt-4">
            {/* QR Colors */}
            <div className="space-y-4">
              {(['foreground', 'background'] as const).map(key => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {key === 'foreground' ? 'QR Color' : 'Background Color'}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={colors[key]}
                      onChange={e => onColorsChange({ ...colors, [key]: e.target.value })}
                      className="h-10 w-14 rounded-lg cursor-pointer border border-gray-300 shrink-0"
                    />
                    <input
                      type="text"
                      value={colors[key]}
                      onChange={e => onColorsChange({ ...colors, [key]: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* QR Logo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">QR Code Logo</label>
              {qrLogoUrl ? (
                <div className="flex items-center gap-3">
                  <img
                    src={qrLogoUrl}
                    alt="QR logo"
                    className="w-14 h-14 object-contain border border-gray-200 rounded-xl p-1 bg-gray-50 shrink-0"
                  />
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => qrLogoRef.current?.click()}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => onQrLogoChange('')}
                      className="px-3 py-1.5 border border-red-200 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 transition flex items-center gap-1"
                    >
                      <X size={11} /> Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => qrLogoRef.current?.click()}
                  className="w-full border-2 border-dashed border-gray-300 rounded-xl py-5 flex flex-col items-center gap-1.5 hover:border-blue-400 transition text-gray-400 hover:text-blue-500"
                >
                  <Upload size={20} />
                  <span className="text-xs font-medium">Upload logo</span>
                  <span className="text-[11px] text-gray-400">PNG, JPG, SVG</span>
                </button>
              )}
              <input
                ref={qrLogoRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={loadFile(onQrLogoChange)}
              />
            </div>

            {/* Error Correction */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Error Correction</label>
              <div className="grid grid-cols-4 gap-2">
                {(['L', 'M', 'Q', 'H'] as const).map(level => (
                  <button
                    key={level}
                    onClick={() => onErrorCorrectionChange(level)}
                    className={`py-2 rounded-xl text-sm font-bold border-2 transition ${
                      errorCorrection === level
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5">
                {errorCorrection === 'L' ? '7%' : errorCorrection === 'M' ? '15%' : errorCorrection === 'Q' ? '25%' : '30%'} damage recovery
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ── Pattern ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Grid3X3" title="Pattern" isOpen={expanded === 'Pattern'} onToggle={() => toggle('Pattern')} />
        {expanded === 'Pattern' && (
          <div className="px-5 pb-5 border-t border-gray-100 pt-4">
            <div className="grid grid-cols-3 gap-2">
              {(['square', 'rounded', 'dots', 'extra-rounded', 'classy', 'classy-rounded'] as DotType[]).map(t => (
                <button
                  key={t}
                  onClick={() => onDotTypeChange(t)}
                  className={`py-2.5 rounded-xl text-xs font-bold border-2 transition ${
                    dotType === t
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {t === 'extra-rounded' ? 'Extra Rounded' : t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Corners ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="BoxSelect" title="Corners" isOpen={expanded === 'Corners'} onToggle={() => toggle('Corners')} />
        {expanded === 'Corners' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Corner Square Style</label>
              <div className="flex gap-2">
                {(['square', 'extra-rounded', 'dot' ] as CornerSquareType[]).map(t => (
                  <button
                    key={t}
                    onClick={() => onCornerSquareTypeChange(t)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition ${
                      cornerSquareType === t
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {t === 'extra-rounded' ? 'Extra Rounded' : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Corner Dot Style</label>
              <div className="flex gap-2">
                {(['square', 'dot'] as CornerDotType[]).map(t => (
                  <button
                    key={t}
                    onClick={() => onCornerDotTypeChange(t)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition ${
                      cornerDotType === t
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Frame ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Layout" title="Frame" isOpen={expanded === 'Frame'} onToggle={() => toggle('Frame')} />
        {expanded === 'Frame' && (
          <div className="px-5 pb-5 border-t border-gray-100 pt-4">
            <div className="flex gap-2">
              {(['none', 'solid', 'rounded', 'double', 'shadow'] as FrameStyle[]).map(f => (
                <button
                  key={f}
                  onClick={() => onFrameStyleChange(f)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition ${
                    frameStyle === f
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Basic Information ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Info" title="Basic Information" isOpen={expanded === 'Basic Information'} onToggle={() => toggle('Basic Information')} />
        {expanded === 'Basic Information' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-4 pt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
              <input
                type="text"
                value={basicInfo.title}
                onChange={e => onBasicInfoChange({ ...basicInfo, title: e.target.value })}
                placeholder="Your name or brand"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Subtitle</label>
              <input
                type="text"
                value={basicInfo.subtitle}
                onChange={e => onBasicInfoChange({ ...basicInfo, subtitle: e.target.value })}
                placeholder="Tagline or role"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea
                value={basicInfo.description}
                onChange={e => onBasicInfoChange({ ...basicInfo, description: e.target.value })}
                placeholder="A short description..."
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Profile Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
              {basicInfo.profileImageUrl ? (
                <div className="flex items-center gap-3">
                  <img
                    src={basicInfo.profileImageUrl}
                    alt="Profile"
                    className="w-14 h-14 object-cover rounded-full border-2 border-gray-200 shrink-0"
                  />
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => profileImgRef.current?.click()}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => onBasicInfoChange({ ...basicInfo, profileImageUrl: '' })}
                      className="px-3 py-1.5 border border-red-200 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 transition flex items-center gap-1"
                    >
                      <X size={11} /> Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => profileImgRef.current?.click()}
                  className="w-full border-2 border-dashed border-gray-300 rounded-xl py-5 flex flex-col items-center gap-1.5 hover:border-blue-400 transition text-gray-400 hover:text-blue-500"
                >
                  <Upload size={20} />
                  <span className="text-xs font-medium">Upload profile image</span>
                  <span className="text-[11px] text-gray-400">PNG, JPG, SVG</span>
                </button>
              )}
              <input
                ref={profileImgRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={loadFile(url => onBasicInfoChange({ ...basicInfo, profileImageUrl: url }))}
              />
            </div>

            {/* Page Colors */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Page Colors</label>
              <div className="space-y-3">
                {[
                  { label: 'Header / accent', value: basicInfo.bgColor, key: 'bgColor' as const },
                  { label: 'Body text', value: basicInfo.textColor, key: 'textColor' as const },
                  { label: 'Link buttons', value: basicInfo.buttonColor, key: 'buttonColor' as const },
                ].map(({ label, value, key }) => (
                  <div key={key} className="flex items-center gap-3">
                    <input
                      type="color"
                      value={value}
                      onChange={e => onBasicInfoChange({ ...basicInfo, [key]: e.target.value })}
                      className="h-9 w-12 rounded-lg cursor-pointer border border-gray-300 shrink-0"
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={e => onBasicInfoChange({ ...basicInfo, [key]: e.target.value })}
                      className={`${inputClass} flex-1`}
                    />
                    <span className="text-xs text-gray-400 shrink-0 w-24">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Social Media ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Share2" title="Social Media" isOpen={expanded === 'Social Media'} onToggle={() => toggle('Social Media')} />
        {expanded === 'Social Media' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-2.5 pt-4">
            {socialLinks.map(link => (
              <div key={link.id} className="flex gap-2 items-center">
                <select
                  value={link.platform}
                  onChange={e => updateSocial(link.id, 'platform', e.target.value)}
                  className="shrink-0 px-2 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none bg-white"
                >
                  {SOCIAL_PLATFORMS.map(p => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
                <input
                  type="url"
                  value={link.url}
                  onChange={e => updateSocial(link.id, 'url', e.target.value)}
                  placeholder="https://..."
                  className={`flex-1 ${inputClass}`}
                />
                <button
                  onClick={() => removeSocial(link.id)}
                  className="shrink-0 w-8 h-8 flex items-center justify-center text-red-400 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button
              onClick={addSocial}
              className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition"
            >
              <Plus size={15} /> Add social link
            </button>
          </div>
        )}
      </div>

      {/* ── List of Links ── */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="Link2" title="List of Links" isOpen={expanded === 'List of Links'} onToggle={() => toggle('List of Links')} />
        {expanded === 'List of Links' && (
          <div className="px-5 pb-5 border-t border-gray-100 space-y-3 pt-4">
            {customLinks.map((link, idx) => (
              <div key={link.id} className="bg-gray-50 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400">LINK {idx + 1}</span>
                  <button
                    onClick={() => removeLink(link.id)}
                    className="w-6 h-6 flex items-center justify-center text-red-400 hover:bg-red-100 rounded transition"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <input
                  type="text"
                  value={link.title}
                  onChange={e => updateLink(link.id, 'title', e.target.value)}
                  placeholder="Button label"
                  className={inputClass}
                />
                <input
                  type="url"
                  value={link.url}
                  onChange={e => updateLink(link.id, 'url', e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>
            ))}
            <button
              onClick={addLink}
              className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition"
            >
              <Plus size={15} /> Add link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
