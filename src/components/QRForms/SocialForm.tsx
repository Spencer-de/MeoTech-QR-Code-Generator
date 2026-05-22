import { useState, useRef } from 'react';
import { ChevronRight, Palette, User, Globe, Type, Smile, QrCode, Lock, Folder, Upload, X, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface SocialFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
  type: 'facebook' | 'instagram' | 'whatsapp' | 'social';
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];

const pageLabel: Record<string, string> = {
  facebook: 'Facebook page',
  instagram: 'Instagram profile',
  social: 'social media page',
};

const urlPlaceholder: Record<string, string> = {
  facebook: 'https://facebook.com/your-page',
  instagram: 'https://instagram.com/your-username',
  social: 'https://example.com/your-profile',
};

const SECTIONS = [
  { id: 'design',  Icon: Palette, title: 'Design',              subtitle: 'Choose between a background image or a background color for your page.', required: false },
  { id: 'image',   Icon: User,    title: 'Profile Image',       subtitle: 'Choose between uploading your own profile image or keeping the platform logo.', required: false },
  { id: 'info',    Icon: Globe,   title: 'Basic Information',   subtitle: 'Provide information about your page.',                                    required: true  },
  { id: 'fonts',   Icon: Type,    title: 'Fonts',               subtitle: 'Make your page unique with original fonts.',                              required: false },
  { id: 'welcome', Icon: Smile,   title: 'Welcome Screen',      subtitle: 'Display an image while your page loads.',                                 required: false },
  { id: 'name',    Icon: QrCode,  title: 'Name of the QR Code', subtitle: 'Give a name to your QR code.',                                           required: false },
  { id: 'password',Icon: Lock,    title: 'Password',            subtitle: 'Protect your page with a password.',                                      required: false },
  { id: 'folder',  Icon: Folder,  title: 'Folder',              subtitle: 'Link this QR to an existing or a new folder.',                           required: false },
] as const;

export const SocialForm = ({ config, onChange, type }: SocialFormProps) => {
  const [expanded, setExpanded] = useState<string>('info');
  const photoRef = useRef<HTMLInputElement>(null);
  const welcomeRef = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, profileImageUrl: reader.result as string });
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
                {title}{required && <span className="text-red-500 ml-0.5">*</span>}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {id === 'info' ? `Provide information about your ${pageLabel[type] || 'page'}.` : subtitle}
              </p>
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
                        { s: '#e9d5ff', e: '#ddd6fe' },
                        { s: '#bfdbfe', e: '#e9d5ff' },
                        { s: '#bbf7d0', e: '#a5f3fc' },
                        { s: '#fde68a', e: '#fecaca' },
                        { s: '#f5d0fe', e: '#ddd6fe' },
                        { s: '#e0f2fe', e: '#f0fdfa' },
                      ].map(g => {
                        const active = (config.background || '#e9d5ff') === g.s && (config.backgroundEnd || '#ddd6fe') === g.e;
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
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#e9d5ff' }}>
                          <Pencil size={13} className="text-gray-600" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.background || '#e9d5ff'}</span>
                        <input type="color" value={config.background || '#e9d5ff'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, background: config.backgroundEnd || '#ddd6fe', backgroundEnd: config.background || '#e9d5ff' })}
                      className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                    >
                      <ArrowLeftRight size={15} className="text-green-500" />
                    </button>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#ddd6fe' }}>
                          <Pencil size={13} className="text-gray-600" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#ddd6fe'}</span>
                        <input type="color" value={config.backgroundEnd || '#ddd6fe'} onChange={e => onChange({ ...config, backgroundEnd: e.target.value })} className="hidden" />
                      </label>
                    </div>
                  </div>
                </>
              )}

              {id === 'image' && (
                <>
                  <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  {config.profileImageUrl ? (
                    <div className="flex items-center gap-3">
                      <img src={config.profileImageUrl} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-gray-200" />
                      <button onClick={() => onChange({ ...config, profileImageUrl: '' })} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition">
                        <X size={12} /> Remove photo
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => photoRef.current?.click()} className="w-full flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition">
                      <Upload size={20} className="text-gray-400" />
                      <span className="text-sm text-gray-500 font-medium">Upload profile photo</span>
                      <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                    </button>
                  )}
                </>
              )}

              {id === 'info' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Profile URL <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="url"
                      placeholder={urlPlaceholder[type] || 'https://example.com'}
                      value={config.profileUrl || ''}
                      onChange={e => onChange({ ...config, profileUrl: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Page / Display Name</label>
                    <input type="text" placeholder="e.g. Twin Treats Bakery" value={config.pageName || config.displayName || ''} onChange={e => onChange({ ...config, pageName: e.target.value, displayName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio / Description</label>
                    <textarea placeholder="A short description about your page…" value={config.bio || ''} onChange={e => onChange({ ...config, bio: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                  {type === 'instagram' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                      <input type="url" placeholder="www.yourwebsite.com" value={config.website || ''} onChange={e => onChange({ ...config, website: e.target.value })} className={inputClass} />
                    </div>
                  )}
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
                  <input type="text" placeholder="e.g. My Social QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
                </div>
              )}

              {id === 'password' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Page Password</label>
                  <input type="password" placeholder="Leave blank for no password" value={config.pagePassword || ''} onChange={e => onChange({ ...config, pagePassword: e.target.value })} className={inputClass} />
                </div>
              )}

              {id === 'folder' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Folder Name</label>
                  <input type="text" placeholder="e.g. Social Campaigns" value={config.folderName || ''} onChange={e => onChange({ ...config, folderName: e.target.value })} className={inputClass} />
                </div>
              )}

            </div>
          )}
        </div>
      ))}
    </div>
  );
};
