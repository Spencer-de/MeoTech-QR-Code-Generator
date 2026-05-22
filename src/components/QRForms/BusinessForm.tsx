import { useState, useRef } from 'react';
import { ChevronRight, Palette, Info, Clock, MapPin, Globe, UserCircle, LayoutGrid, Upload, X, QrCode, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface BusinessFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const SOCIAL_PLATFORMS = ['Facebook', 'Instagram', 'Twitter / X', 'LinkedIn', 'YouTube', 'TikTok'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const FACILITIES = ['WiFi', 'Parking', 'Accessibility', 'Air Conditioning', 'Outdoor Seating', 'Takeaway', 'Delivery', 'Pet Friendly'];

const SECTIONS = [
  { id: 'design',   Icon: Palette,     title: 'Design',              subtitle: 'Choose a color theme for your page.',          required: false },
  { id: 'info',     Icon: Info,        title: 'Business Information',subtitle: 'Add your business details.',                   required: true  },
  { id: 'hours',    Icon: Clock,       title: 'Opening Hours',       subtitle: 'Let customers know when you are open.',        required: false },
  { id: 'location', Icon: MapPin,      title: 'Location',            subtitle: 'Add your business address.',                  required: false },
  { id: 'contact',  Icon: Info,        title: 'Contact Information', subtitle: 'Add contact details for customers.',           required: false },
  { id: 'social',   Icon: Globe,       title: 'Social Networks',     subtitle: 'Add social media links to your page.',         required: false },
  { id: 'about',    Icon: UserCircle,  title: 'About Company',       subtitle: 'Tell your story and share your mission.',      required: false },
  { id: 'facilities',Icon: LayoutGrid, title: 'Facilities',          subtitle: 'Highlight the amenities you offer.',           required: false },
] as const;

type Hours = { open: string; close: string; closed: boolean };

export const BusinessForm = ({ config, onChange }: BusinessFormProps) => {
  const [expanded, setExpanded] = useState<string>('info');
  const logoRef = useRef<HTMLInputElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

  const hours: Record<string, Hours> = config.openingHours || {};
  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];
  const facilities: string[] = config.facilities || [];

  const setHours = (day: string, field: keyof Hours, val: string | boolean) => {
    const existing: Hours = hours[day] || { open: '09:00', close: '17:00', closed: false };
    onChange({ ...config, openingHours: { ...hours, [day]: { ...existing, [field]: val } } });
  };

  const updateSocial = (i: number, field: 'platform' | 'url', val: string) => {
    const updated = [...socialLinks];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, socialLinks: updated });
  };
  const addSocial = () => onChange({ ...config, socialLinks: [...socialLinks, { platform: 'Facebook', url: '' }] });
  const removeSocial = (i: number) => onChange({ ...config, socialLinks: socialLinks.filter((_, idx) => idx !== i) });

  const toggleFacility = (f: string) => {
    const updated = facilities.includes(f) ? facilities.filter(x => x !== f) : [...facilities, f];
    onChange({ ...config, facilities: updated });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, logoUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, businessPhotoUrl: reader.result as string });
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
                        { s: '#1e40af', e: '#0891b2' },
                        { s: '#1e3a8a', e: '#3b82f6' },
                        { s: '#065f46', e: '#0f766e' },
                        { s: '#7c3aed', e: '#4f46e5' },
                        { s: '#db2777', e: '#d97706' },
                        { s: '#111827', e: '#374151' },
                      ].map(g => {
                        const active = (config.background || '#1e40af') === g.s && (config.backgroundEnd || '#0891b2') === g.e;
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
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#1e40af' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.background || '#1e40af'}</span>
                        <input type="color" value={config.background || '#1e40af'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, background: config.backgroundEnd || '#0891b2', backgroundEnd: config.background || '#1e40af' })}
                      className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                    >
                      <ArrowLeftRight size={15} className="text-green-500" />
                    </button>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#0891b2' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#0891b2'}</span>
                        <input type="color" value={config.backgroundEnd || '#0891b2'} onChange={e => onChange({ ...config, backgroundEnd: e.target.value })} className="hidden" />
                      </label>
                    </div>
                  </div>
                </>
              )}

              {id === 'info' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. Boulangerie Pâtissier" value={config.businessName || ''} onChange={e => onChange({ ...config, businessName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tagline / Subtitle</label>
                    <input type="text" placeholder="e.g. Freshly baked happiness every day" value={config.tagline || ''} onChange={e => onChange({ ...config, tagline: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Photo</label>
                    <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                    {config.businessPhotoUrl ? (
                      <div className="relative rounded-xl overflow-hidden border border-gray-200">
                        <img src={config.businessPhotoUrl} alt="Business" className="w-full h-32 object-cover" />
                        <button onClick={() => onChange({ ...config, businessPhotoUrl: '' })} className="absolute top-2 right-2 w-7 h-7 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition">
                          <X size={14} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => photoRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                        <Upload size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500 font-medium">Upload business photo</span>
                        <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
                    <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                    {config.logoUrl ? (
                      <div className="flex items-center gap-3">
                        <img src={config.logoUrl} alt="Logo" className="w-12 h-12 rounded-xl object-cover border border-gray-200" />
                        <button onClick={() => onChange({ ...config, logoUrl: '' })} className="text-xs text-red-400 hover:text-red-600 transition">Remove</button>
                      </div>
                    ) : (
                      <button onClick={() => logoRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                        <Upload size={18} className="text-gray-400" />
                        <span className="text-sm text-gray-500 font-medium">Upload logo</span>
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category / Type</label>
                    <input type="text" placeholder="e.g. Bakery, Restaurant, Retail" value={config.businessCategory || ''} onChange={e => onChange({ ...config, businessCategory: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Action Button Label</label>
                    <input type="text" placeholder="e.g. View Menu, Book Now, Shop" value={config.actionLabel || ''} onChange={e => onChange({ ...config, actionLabel: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Action Button URL</label>
                    <input type="url" placeholder="https://example.com/menu" value={config.actionUrl || ''} onChange={e => onChange({ ...config, actionUrl: e.target.value })} className={inputClass} />
                  </div>
                </>
              )}

              {id === 'hours' && (
                <div className="space-y-3">
                  {DAYS.map(day => {
                    const h: Hours = hours[day] || { open: '09:00', close: '17:00', closed: false };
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

              {id === 'location' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                    <input type="text" placeholder="123 Main Street" value={config.address || ''} onChange={e => onChange({ ...config, address: e.target.value })} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input type="text" placeholder="New York" value={config.city || ''} onChange={e => onChange({ ...config, city: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                      <input type="text" placeholder="10001" value={config.postalCode || ''} onChange={e => onChange({ ...config, postalCode: e.target.value })} className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                    <input type="text" placeholder="United States" value={config.country || ''} onChange={e => onChange({ ...config, country: e.target.value })} className={inputClass} />
                  </div>
                </>
              )}

              {id === 'contact' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={config.phone || ''} onChange={e => onChange({ ...config, phone: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" placeholder="hello@business.com" value={config.email || ''} onChange={e => onChange({ ...config, email: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input type="url" placeholder="https://example.com" value={config.businessUrl || ''} onChange={e => onChange({ ...config, businessUrl: e.target.value })} className={inputClass} />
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

              {id === 'about' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About the Company</label>
                  <textarea placeholder="Tell your story, share your mission, or describe what makes you unique…" value={config.aboutText || ''} onChange={e => onChange({ ...config, aboutText: e.target.value })} rows={4} className={`${inputClass} resize-none`} />
                </div>
              )}

              {id === 'facilities' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Available Facilities</label>
                  <div className="flex flex-wrap gap-2">
                    {FACILITIES.map(f => (
                      <button
                        key={f}
                        onClick={() => toggleFacility(f)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${facilities.includes(f) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      ))}

      {/* Name section outside SECTIONS array */}
      <div>
        <button
          onClick={() => toggle('name')}
          className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
        >
          <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center shrink-0">
            <QrCode size={16} className="text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-[15px]">Name of the QR Code</p>
            <p className="text-xs text-gray-400 mt-0.5">Give a name to your QR code.</p>
          </div>
          <ChevronRight size={18} className={`text-gray-400 shrink-0 transition-transform duration-200 ${expanded === 'name' ? 'rotate-90' : ''}`} />
        </button>
        {expanded === 'name' && (
          <div className="px-5 pb-5 border-t border-gray-100 pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">QR Code Name</label>
            <input type="text" placeholder="e.g. My Business QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
          </div>
        )}
      </div>
    </div>
  );
};
