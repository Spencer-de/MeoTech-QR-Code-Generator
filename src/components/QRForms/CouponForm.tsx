import { useState, useRef } from 'react';
import { ChevronRight, Palette, Percent, Info, Type, Smile, QrCode, Upload, X, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface CouponFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const SECTIONS = [
  { id: 'design',  Icon: Palette,  title: 'Design',                subtitle: 'Choose a color theme for your page.',          required: false },
  { id: 'offer',   Icon: Percent,  title: 'Offer Information',      subtitle: 'Provide information about your company.',       required: false },
  { id: 'coupon',  Icon: Info,     title: 'Coupon Information',     subtitle: 'Provide information about this coupon.',        required: true  },
  { id: 'fonts',   Icon: Type,     title: 'Fonts',                  subtitle: 'Make your page unique with original fonts.',    required: false },
  { id: 'welcome', Icon: Smile,    title: 'Welcome Screen',         subtitle: 'Display an image while your page loads.',      required: false },
  { id: 'name',    Icon: QrCode,   title: 'Name of the QR Code',   subtitle: 'Give a name to your QR code.',                 required: false },
] as const;

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];

export const CouponForm = ({ config, onChange }: CouponFormProps) => {
  const [expanded, setExpanded] = useState<string>('coupon');
  const fileRef = useRef<HTMLInputElement>(null);
  const welcomeRef = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, heroImageUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleWelcomeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, welcomeImageUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm divide-y divide-gray-100">
      {SECTIONS.map(({ id, Icon, title, subtitle, required }) => (
        <div key={id}>
          <button
            onClick={() => toggle(id)}
            className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
          >
            <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center shrink-0">
              <Icon size={16} className="text-gray-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 text-[15px]">
                {title}
                {required && <span className="text-red-500 ml-0.5">*</span>}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
            </div>
            <ChevronRight
              size={18}
              className={`text-gray-400 shrink-0 transition-transform duration-200 ${expanded === id ? 'rotate-90' : ''}`}
            />
          </button>

          {expanded === id && (
            <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
              {id === 'design' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Color palette</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { s: '#7c3aed', e: '#d4f03c' },
                        { s: '#2563eb', e: '#fbbf24' },
                        { s: '#db2777', e: '#fb923c' },
                        { s: '#d97706', e: '#f87171' },
                        { s: '#059669', e: '#34d399' },
                        { s: '#dc2626', e: '#60a5fa' },
                      ].map(g => {
                        const active = (config.bgColor || '#7c3aed') === g.s && (config.accentColor || '#d4f03c') === g.e;
                        return (
                          <button
                            key={`${g.s}-${g.e}`}
                            onClick={() => onChange({ ...config, bgColor: g.s, accentColor: g.e })}
                            className={`flex rounded-lg overflow-hidden border-2 transition h-10 w-16 shrink-0 ${active ? 'border-green-500' : 'border-transparent hover:border-gray-300'}`}
                          >
                            <div className="flex-1" style={{ backgroundColor: g.s }} />
                            <div className="flex-1" style={{ backgroundColor: g.e }} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Background color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.bgColor || '#7c3aed' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.bgColor || '#7c3aed'}</span>
                        <input type="color" value={config.bgColor || '#7c3aed'} onChange={e => onChange({ ...config, bgColor: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, bgColor: config.accentColor || '#d4f03c', accentColor: config.bgColor || '#7c3aed' })}
                      className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                    >
                      <ArrowLeftRight size={15} className="text-green-500" />
                    </button>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Accent color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.accentColor || '#d4f03c' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.accentColor || '#d4f03c'}</span>
                        <input type="color" value={config.accentColor || '#d4f03c'} onChange={e => onChange({ ...config, accentColor: e.target.value })} className="hidden" />
                      </label>
                    </div>
                  </div>
                </>
              )}

              {id === 'offer' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Store / Company Name</label>
                    <input type="text" placeholder="e.g. Video Games Store" value={config.storeName || ''} onChange={e => onChange({ ...config, storeName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hero Banner Image</label>
                    <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
                    {config.heroImageUrl ? (
                      <div className="relative rounded-xl overflow-hidden border border-gray-200">
                        <img src={config.heroImageUrl} alt="Hero banner" className="w-full h-32 object-cover" />
                        <button
                          onClick={() => onChange({ ...config, heroImageUrl: '' })}
                          className="absolute top-2 right-2 w-7 h-7 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition"
                        >
                          <X size={14} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => fileRef.current?.click()}
                        className="w-full flex flex-col items-center gap-2 py-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition"
                      >
                        <Upload size={22} className="text-gray-400" />
                        <span className="text-sm text-gray-500 font-medium">Click to upload from device</span>
                        <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Offer Description</label>
                    <textarea placeholder="Available on all our products for a limited time only!" value={config.description || ''} onChange={e => onChange({ ...config, description: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </>
              )}

              {id === 'coupon' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Coupon Title <span className="text-red-500">*</span>
                    </label>
                    <input type="text" placeholder="Summer Sale" value={config.title || ''} onChange={e => onChange({ ...config, title: e.target.value })} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Discount <span className="text-red-500">*</span>
                      </label>
                      <input type="text" placeholder="25% OFF" value={config.discount || ''} onChange={e => onChange({ ...config, discount: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Code</label>
                      <input type="text" placeholder="SAVE25" value={config.couponCode || ''} onChange={e => onChange({ ...config, couponCode: e.target.value })} className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiration Date</label>
                    <input type="date" value={config.expiryDate || ''} onChange={e => onChange({ ...config, expiryDate: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Terms & Conditions</label>
                    <textarea placeholder="One use per customer…" value={config.terms || ''} onChange={e => onChange({ ...config, terms: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </>
              )}

              {id === 'fonts' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
                  <select value={config.fontFamily || 'Default'} onChange={e => onChange({ ...config, fontFamily: e.target.value })} className={inputClass}>
                    {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              )}

              {id === 'welcome' && (
                <>
                  <input ref={welcomeRef} type="file" accept="image/*" className="hidden" onChange={handleWelcomeUpload} />
                  {config.welcomeImageUrl ? (
                    <div className="relative rounded-xl overflow-hidden border border-gray-200">
                      <img src={config.welcomeImageUrl} alt="Welcome screen" className="w-full h-32 object-cover" />
                      <button onClick={() => onChange({ ...config, welcomeImageUrl: '' })} className="absolute top-2 right-2 w-7 h-7 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition">
                        <X size={14} className="text-white" />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => welcomeRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                      <Upload size={20} className="text-gray-400" />
                      <span className="text-sm text-gray-500 font-medium">Upload welcome image from device</span>
                      <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                    </button>
                  )}
                </>
              )}

              {id === 'name' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">QR Code Name</label>
                  <input type="text" placeholder="e.g. Holiday Coupon 2025" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
