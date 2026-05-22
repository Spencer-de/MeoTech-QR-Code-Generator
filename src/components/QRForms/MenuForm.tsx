import { useState, useRef } from 'react';
import { ChevronRight, Palette, UtensilsCrossed, List, Clock, Phone, Globe, Type, Smile, QrCode, Upload, X, Pencil, ArrowLeftRight, Plus, FileText } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface MenuFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];
const SOCIAL_PLATFORMS = ['Facebook', 'Instagram', 'Twitter / X', 'TikTok', 'YouTube', 'LinkedIn'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
type Hours = { open: string; close: string; closed: boolean };

const SECTIONS = [
  { id: 'design',  Icon: Palette,         title: 'Design',                  subtitle: 'Choose a color theme for your page.',                required: false },
  { id: 'info',    Icon: UtensilsCrossed, title: 'Restaurant Information',   subtitle: 'Introduce your restaurant in a few words.',          required: false },
  { id: 'menu',    Icon: List,            title: 'Menu',                     subtitle: 'Provide your menu information.',                     required: true  },
  { id: 'hours',   Icon: Clock,           title: 'Opening Hours',            subtitle: 'Business hours for each day of the week.',           required: false },
  { id: 'contact', Icon: Phone,           title: 'Contact Information',      subtitle: 'Provide contact information.',                       required: false },
  { id: 'social',  Icon: Globe,           title: 'Social Networks',          subtitle: 'Add social media links to your page.',               required: false },
  { id: 'fonts',   Icon: Type,            title: 'Fonts',                    subtitle: 'Make your page unique with original fonts.',         required: false },
  { id: 'welcome', Icon: Smile,           title: 'Welcome Screen',           subtitle: 'Display an image while your page loads.',            required: false },
  { id: 'name',    Icon: QrCode,          title: 'Name of the QR Code',      subtitle: 'Give a name to your QR code.',                      required: false },
] as const;

export const MenuForm = ({ config, onChange }: MenuFormProps) => {
  const [expanded, setExpanded] = useState<string>('menu');
  const logoRef = useRef<HTMLInputElement>(null);
  const welcomeRef = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

  const hours: Record<string, Hours> = config.openingHours || {};
  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];
  const items: { name: string; description: string; price: string }[] = config.items || [];

  const setHours = (day: string, field: keyof Hours, val: string | boolean) => {
    const existing: Hours = hours[day] || { open: '09:00', close: '17:00', closed: false };
    onChange({ ...config, openingHours: { ...hours, [day]: { ...existing, [field]: val } } });
  };

  const addItem = () => onChange({ ...config, items: [...items, { name: '', description: '', price: '' }] });
  const updateItem = (index: number, field: string, value: string) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...config, items: updated });
  };
  const removeItem = (index: number) => onChange({ ...config, items: items.filter((_, i) => i !== index) });

  const updateSocial = (i: number, field: 'platform' | 'url', val: string) => {
    const updated = [...socialLinks];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, socialLinks: updated });
  };
  const addSocial = () => onChange({ ...config, socialLinks: [...socialLinks, { platform: 'Facebook', url: '' }] });
  const removeSocial = (i: number) => onChange({ ...config, socialLinks: socialLinks.filter((_, idx) => idx !== i) });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, logoUrl: reader.result as string });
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

  if (!config.menuMode) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <p className="font-bold text-gray-900 text-center text-[16px]">How do you want to add your menu?</p>
        <p className="text-sm text-gray-400 text-center mt-1 mb-6">Choose how you'll provide your menu content</p>
        <div className="space-y-3">
          {([
            { Icon: UtensilsCrossed, title: 'Build my digital menu', desc: 'Create your menu categories and items directly in the app', mode: 'digital', bg: '#f97316' },
            { Icon: FileText,        title: 'I have a PDF menu',     desc: 'Upload or link to a PDF version of your menu',              mode: 'pdf',     bg: '#0891b2' },
            { Icon: Globe,           title: 'I have a menu link',    desc: 'Redirect customers to your existing online menu',           mode: 'link',    bg: '#7c3aed' },
          ] as const).map(({ Icon, title, desc, mode, bg }) => (
            <button
              key={mode}
              onClick={() => onChange({ ...config, menuMode: mode })}
              className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition text-left group"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
                <Icon size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-[14px]">{title}</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
              </div>
              <ChevronRight size={18} className="text-gray-300 shrink-0 group-hover:text-blue-400 transition" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1 pb-0.5">
        <div className="flex items-center gap-2">
          <UtensilsCrossed size={13} className="text-orange-500" />
          <span className="text-xs font-semibold text-gray-500">Digital Menu</span>
        </div>
        <button
          onClick={() => onChange({ ...config, menuMode: undefined })}
          className="text-xs text-blue-500 hover:text-blue-700 font-semibold transition"
        >
          Change type
        </button>
      </div>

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
                  {title}{required && <span className="text-red-500 ml-0.5">*</span>}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
              </div>
              <ChevronRight size={18} className={`text-gray-400 shrink-0 transition-transform duration-200 ${expanded === id ? 'rotate-90' : ''}`} />
            </button>

            {expanded === id && (
              <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">

                {id === 'design' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Color palette</label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { s: '#d4a574', e: '#c4923e' },
                          { s: '#f97316', e: '#ea580c' },
                          { s: '#16a34a', e: '#14532d' },
                          { s: '#0891b2', e: '#0e7490' },
                          { s: '#7c3aed', e: '#6d28d9' },
                          { s: '#dc2626', e: '#991b1b' },
                        ].map(g => {
                          const active = (config.background || '#d4a574') === g.s && (config.backgroundEnd || '#c4923e') === g.e;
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
                    <div className="flex items-end gap-3">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Primary color</label>
                        <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                          <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#d4a574' }}>
                            <Pencil size={13} className="text-white" />
                          </div>
                          <span className="text-sm text-gray-700 flex-1">{config.background || '#d4a574'}</span>
                          <input type="color" value={config.background || '#d4a574'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                        </label>
                      </div>
                      <button
                        onClick={() => onChange({ ...config, background: config.backgroundEnd || '#c4923e', backgroundEnd: config.background || '#d4a574' })}
                        className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                      >
                        <ArrowLeftRight size={15} className="text-green-500" />
                      </button>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                        <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                          <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#c4923e' }}>
                            <Pencil size={13} className="text-white" />
                          </div>
                          <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#c4923e'}</span>
                          <input type="color" value={config.backgroundEnd || '#c4923e'} onChange={e => onChange({ ...config, backgroundEnd: e.target.value })} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </>
                )}

                {id === 'info' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="e.g. TastyFood" value={config.restaurantName || ''} onChange={e => onChange({ ...config, restaurantName: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea placeholder="Fresh, flavorful, and nourishing dishes…" value={config.description || ''} onChange={e => onChange({ ...config, description: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
                      <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                      {config.logoUrl ? (
                        <div className="flex items-center gap-3">
                          <img src={config.logoUrl} alt="Logo" className="w-14 h-14 rounded-xl object-cover border border-gray-200" />
                          <button onClick={() => onChange({ ...config, logoUrl: '' })} className="text-xs text-red-400 hover:text-red-600 transition">Remove</button>
                        </div>
                      ) : (
                        <button onClick={() => logoRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                          <Upload size={18} className="text-gray-400" />
                          <span className="text-sm text-gray-500 font-medium">Upload restaurant logo</span>
                          <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                        </button>
                      )}
                    </div>
                  </>
                )}

                {id === 'menu' && (
                  <>
                    <div className="space-y-3">
                      {items.map((item, index) => (
                        <div key={index} className="p-3 border border-gray-200 rounded-xl space-y-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Item / Category name"
                              value={item.name}
                              onChange={e => updateItem(index, 'name', e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            />
                            <input
                              type="text"
                              placeholder="Price"
                              value={item.price}
                              onChange={e => updateItem(index, 'price', e.target.value)}
                              className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            />
                            <button onClick={() => removeItem(index)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition shrink-0">
                              <X size={16} />
                            </button>
                          </div>
                          <input
                            type="text"
                            placeholder="Description (optional)"
                            value={item.description}
                            onChange={e => updateItem(index, 'description', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={addItem}
                      className="flex items-center gap-2 w-full px-4 py-2 border border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition text-sm text-gray-500 font-medium"
                    >
                      <Plus size={16} /> Add Menu Item
                    </button>
                  </>
                )}

                {id === 'hours' && (
                  <div className="space-y-3">
                    {DAYS.map(day => {
                      const h: Hours = hours[day] || { open: '09:00', close: '22:00', closed: false };
                      return (
                        <div key={day} className="flex items-center gap-2">
                          <span className="text-sm text-gray-700 w-24 shrink-0">{day.slice(0, 3)}</span>
                          <label className="flex items-center gap-1 text-xs text-gray-500 shrink-0">
                            <input type="checkbox" checked={h.closed} onChange={e => setHours(day, 'closed', e.target.checked)} className="rounded" />
                            Closed
                          </label>
                          {!h.closed && (
                            <>
                              <input type="time" value={h.open} onChange={e => setHours(day, 'open', e.target.value)} className="px-2 py-1 border border-gray-300 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500 flex-1" />
                              <span className="text-gray-400 text-xs">–</span>
                              <input type="time" value={h.close} onChange={e => setHours(day, 'close', e.target.value)} className="px-2 py-1 border border-gray-300 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500 flex-1" />
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {id === 'contact' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input type="tel" placeholder="+1 (555) 000-0000" value={config.phone || ''} onChange={e => onChange({ ...config, phone: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" placeholder="hello@restaurant.com" value={config.email || ''} onChange={e => onChange({ ...config, email: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                      <input type="url" placeholder="https://restaurant.com" value={config.website || ''} onChange={e => onChange({ ...config, website: e.target.value })} className={inputClass} />
                    </div>
                  </>
                )}

                {id === 'social' && (
                  <>
                    {socialLinks.map((link, i) => (
                      <div key={i} className="flex gap-2 items-start">
                        <select value={link.platform} onChange={e => updateSocial(i, 'platform', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none shrink-0">
                          {SOCIAL_PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <input type="url" placeholder="https://..." value={link.url} onChange={e => updateSocial(i, 'url', e.target.value)} className={`${inputClass} flex-1`} />
                        <button onClick={() => removeSocial(i)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition shrink-0"><X size={16} /></button>
                      </div>
                    ))}
                    <button onClick={addSocial} className="w-full py-2 border border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-blue-400 hover:bg-blue-50 transition">+ Add Social Link</button>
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
                    <input type="text" placeholder="e.g. TastyFood Menu QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
                  </div>
                )}

              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
