import { useState, useRef } from 'react';
import { ChevronRight, Music, Palette, Info, Globe, Type, Smile, QrCode, Lock, Upload, X, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface MP3FormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];
const SOCIAL_PLATFORMS = ['YouTube', 'Instagram', 'Twitter / X', 'TikTok', 'Facebook', 'Spotify'];

const SECTIONS = [
  { id: 'mp3',     Icon: Music,   title: 'MP3',                 subtitle: 'Upload or link your audio track.',           required: true  },
  { id: 'design',  Icon: Palette, title: 'Design',              subtitle: 'Choose a color theme for your page.',        required: false },
  { id: 'info',    Icon: Info,    title: 'Basic Information',   subtitle: 'Add details about your track or album.',     required: false },
  { id: 'social',  Icon: Globe,   title: 'Social Networks',     subtitle: 'Add social media links to your page.',       required: false },
  { id: 'fonts',   Icon: Type,    title: 'Fonts',               subtitle: 'Make your page unique with original fonts.', required: false },
  { id: 'welcome', Icon: Smile,   title: 'Welcome Screen',      subtitle: 'Display an image while your page loads.',    required: false },
  { id: 'name',    Icon: QrCode,  title: 'Name of the QR Code', subtitle: 'Give a name to your QR code.',              required: false },
  { id: 'password',Icon: Lock,    title: 'Password',            subtitle: 'Protect your page with a password.',         required: false },
] as const;

export const MP3Form = ({ config, onChange }: MP3FormProps) => {
  const [expanded, setExpanded] = useState<string>('mp3');
  const coverRef = useRef<HTMLInputElement>(null);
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

  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, coverArtUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const updateSocial = (i: number, field: 'platform' | 'url', val: string) => {
    const updated = [...socialLinks];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, socialLinks: updated });
  };
  const addSocial = () => onChange({ ...config, socialLinks: [...socialLinks, { platform: 'Spotify', url: '' }] });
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

              {id === 'mp3' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Audio URL <span className="text-red-500">*</span></label>
                    <input type="url" placeholder="https://example.com/track.mp3" value={config.audioUrl || ''} onChange={e => onChange({ ...config, audioUrl: e.target.value })} className={inputClass} />
                    <p className="text-xs text-gray-400 mt-1">Direct MP3 link or streaming service URL.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cover Art</label>
                    <input ref={coverRef} type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
                    {config.coverArtUrl ? (
                      <div className="relative rounded-xl overflow-hidden border border-gray-200 w-32 h-32">
                        <img src={config.coverArtUrl} alt="Cover art" className="w-full h-full object-cover" />
                        <button onClick={() => onChange({ ...config, coverArtUrl: '' })} className="absolute top-1 right-1 w-6 h-6 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition">
                          <X size={12} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => coverRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                        <Upload size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500 font-medium">Upload cover art from device</span>
                        <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                      </button>
                    )}
                  </div>
                </>
              )}

              {id === 'design' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Color palette</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { s: '#7c3aed', e: '#6d28d9' },
                        { s: '#4f46e5', e: '#0891b2' },
                        { s: '#db2777', e: '#7c3aed' },
                        { s: '#1e40af', e: '#3b82f6' },
                        { s: '#dc2626', e: '#d97706' },
                        { s: '#111827', e: '#374151' },
                      ].map(g => {
                        const active = (config.background || '#7c3aed') === g.s && (config.backgroundEnd || '#6d28d9') === g.e;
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
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#7c3aed' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.background || '#7c3aed'}</span>
                        <input type="color" value={config.background || '#7c3aed'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, background: config.backgroundEnd || '#6d28d9', backgroundEnd: config.background || '#7c3aed' })}
                      className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                    >
                      <ArrowLeftRight size={15} className="text-green-500" />
                    </button>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#6d28d9' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#6d28d9'}</span>
                        <input type="color" value={config.backgroundEnd || '#6d28d9'} onChange={e => onChange({ ...config, backgroundEnd: e.target.value })} className="hidden" />
                      </label>
                    </div>
                  </div>
                </>
              )}

              {id === 'info' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Track Title</label>
                    <input type="text" placeholder="e.g. Night Drive" value={config.trackTitle || ''} onChange={e => onChange({ ...config, trackTitle: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Artist / Band Name</label>
                    <input type="text" placeholder="e.g. The Midnight" value={config.artistName || ''} onChange={e => onChange({ ...config, artistName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea placeholder="Describe your track or album…" value={config.trackDescription || ''} onChange={e => onChange({ ...config, trackDescription: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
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
                  <input type="text" placeholder="e.g. Night Drive QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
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
