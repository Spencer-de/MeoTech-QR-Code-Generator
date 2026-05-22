import { useState, useRef } from 'react';
import { ChevronRight, Palette, Info, Link2, Globe, Type, Smile, QrCode, Lock, Upload, X, Plus, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface LinksFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];
const SOCIAL_PLATFORMS = ['Facebook', 'Instagram', 'Twitter / X', 'TikTok', 'YouTube', 'LinkedIn', 'Snapchat', 'Pinterest'];

const SECTIONS = [
  { id: 'design',  Icon: Palette,  title: 'Design',              subtitle: 'Choose a color theme for your page.',                              required: false },
  { id: 'info',    Icon: Info,     title: 'Basic Information',   subtitle: 'Add a headline and short description to introduce your list of links', required: true  },
  { id: 'links',   Icon: Link2,    title: 'List of Links',       subtitle: 'Add your profiles usernames or links to social media pages.',       required: false },
  { id: 'social',  Icon: Globe,    title: 'Social Networks',     subtitle: 'Add social media links to your page.',                             required: false },
  { id: 'fonts',   Icon: Type,     title: 'Fonts',               subtitle: 'Make your page unique with original fonts.',                       required: false },
  { id: 'welcome', Icon: Smile,    title: 'Welcome Screen',      subtitle: 'Display an image while your page loads.',                          required: false },
  { id: 'name',    Icon: QrCode,   title: 'Name of the QR Code', subtitle: 'Give a name to your QR code.',                                    required: false },
  { id: 'password',Icon: Lock,     title: 'Password',            subtitle: 'Protect your page with a password.',                               required: false },
] as const;

export const LinksForm = ({ config, onChange }: LinksFormProps) => {
  const [expanded, setExpanded] = useState<string>('info');
  const photoRef = useRef<HTMLInputElement>(null);
  const welcomeRef = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

  const handleWelcomeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, welcomeImageUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const links: { title: string; url: string }[] = config.links || [];
  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, profileImageUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const addLink = () => onChange({ ...config, links: [...links, { title: '', url: '' }] });
  const updateLink = (i: number, field: 'title' | 'url', val: string) => {
    const updated = [...links];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, links: updated });
  };
  const removeLink = (i: number) => onChange({ ...config, links: links.filter((_, idx) => idx !== i) });

  const updateSocial = (i: number, field: 'platform' | 'url', val: string) => {
    const updated = [...socialLinks];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, socialLinks: updated });
  };
  const addSocial = () => onChange({ ...config, socialLinks: [...socialLinks, { platform: 'Instagram', url: '' }] });
  const removeSocial = (i: number) => onChange({ ...config, socialLinks: socialLinks.filter((_, idx) => idx !== i) });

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
                        { s: '#14b8a6', e: '#0891b2' },
                        { s: '#0891b2', e: '#3b82f6' },
                        { s: '#7c3aed', e: '#db2777' },
                        { s: '#3b82f6', e: '#1e40af' },
                        { s: '#5cb85c', e: '#0f766e' },
                        { s: '#111827', e: '#374151' },
                      ].map(g => {
                        const active = (config.background || '#14b8a6') === g.s && (config.backgroundEnd || '#0891b2') === g.e;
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
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#14b8a6' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.background || '#14b8a6'}</span>
                        <input type="color" value={config.background || '#14b8a6'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, background: config.backgroundEnd || '#0891b2', backgroundEnd: config.background || '#14b8a6' })}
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Profile Photo</label>
                    <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                    {config.profileImageUrl ? (
                      <div className="flex items-center gap-3">
                        <img src={config.profileImageUrl} alt="Profile" className="w-14 h-14 rounded-full object-cover border-2 border-gray-200" />
                        <button onClick={() => onChange({ ...config, profileImageUrl: '' })} className="text-xs text-red-400 hover:text-red-600 transition">Remove photo</button>
                      </div>
                    ) : (
                      <button onClick={() => photoRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                        <Upload size={18} className="text-gray-400" />
                        <span className="text-sm text-gray-500 font-medium">Upload profile photo</span>
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Display Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. Jenny Leslie" value={config.displayName || ''} onChange={e => onChange({ ...config, displayName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio / Description</label>
                    <textarea placeholder="e.g. Join me on my social media journey…" value={config.bio || ''} onChange={e => onChange({ ...config, bio: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </>
              )}

              {id === 'links' && (
                <>
                  <div className="space-y-3">
                    {links.map((link, i) => (
                      <div key={i} className="flex gap-2">
                        <div className="flex-1 space-y-2">
                          <input type="text" placeholder="Link title" value={link.title} onChange={e => updateLink(i, 'title', e.target.value)} className={inputClass} />
                          <input type="url" placeholder="https://example.com" value={link.url} onChange={e => updateLink(i, 'url', e.target.value)} className={inputClass} />
                        </div>
                        <button onClick={() => removeLink(i)} className="mt-2 p-2 text-red-400 hover:bg-red-50 rounded-lg transition shrink-0">
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button onClick={addLink} className="flex items-center gap-2 w-full px-4 py-2 border border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition text-sm text-gray-500">
                    <Plus size={16} /> Add Link
                  </button>
                  {links.length === 0 && <p className="text-xs text-gray-400">Add at least one link to get started</p>}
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
                  <input type="text" placeholder="e.g. My Links QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
                </div>
              )}

              {id === 'password' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Page Password</label>
                  <input type="password" placeholder="Leave blank for no password" value={config.pagePassword || ''} onChange={e => onChange({ ...config, pagePassword: e.target.value })} className={inputClass} />
                </div>
              )}

            </div>
          )}
        </div>
      ))}
    </div>
  );
};
