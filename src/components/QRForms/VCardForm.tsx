import { useState, useRef } from 'react';
import { ChevronRight, Palette, UserCircle, Info, MapPin, Building2, Globe, Type, Smile, QrCode, Lock, Folder, Upload, X, Pencil, ArrowLeftRight } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface VCardFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const FONT_OPTIONS = ['Default', 'Roboto', 'Poppins', 'Montserrat', 'Lora', 'Playfair Display'];
const SOCIAL_PLATFORMS = ['LinkedIn', 'Facebook', 'Instagram', 'Twitter / X', 'GitHub', 'YouTube', 'TikTok'];

const SECTIONS = [
  { id: 'design',   Icon: Palette,    title: 'Design',              subtitle: 'Choose a color theme for your page.',                      required: false },
  { id: 'personal', Icon: UserCircle,  title: 'Personal Information',subtitle: 'Fill in your information.',                               required: true  },
  { id: 'contact',  Icon: Info,        title: 'Contact Details',     subtitle: 'Provide the contact information you want to display on your vCard.', required: false },
  { id: 'location', Icon: MapPin,      title: 'Location',            subtitle: 'Provide your address and location information.',          required: false },
  { id: 'company',  Icon: Building2,   title: 'Company Details',     subtitle: 'Add more information about the business you are part of.', required: false },
  { id: 'social',   Icon: Globe,       title: 'Social Networks',     subtitle: 'Add social media links to your page.',                    required: false },
  { id: 'fonts',    Icon: Type,        title: 'Fonts',               subtitle: 'Make your page unique with original fonts.',              required: false },
  { id: 'welcome',  Icon: Smile,       title: 'Welcome Screen',      subtitle: 'Display an image while your page loads.',                 required: false },
  { id: 'name',     Icon: QrCode,      title: 'Name of the QR Code', subtitle: 'Give a name to your QR code.',                          required: false },
  { id: 'password', Icon: Lock,        title: 'Password',            subtitle: 'Protect your page with a password.',                     required: false },
  { id: 'folder',   Icon: Folder,      title: 'Folder',              subtitle: 'Link this QR to an existing or a new folder.',           required: false },
] as const;

export const VCardForm = ({ config, onChange }: VCardFormProps) => {
  const [expanded, setExpanded] = useState<string>('personal');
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

  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...config, profileImageUrl: reader.result as string });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const updateSocial = (i: number, field: 'platform' | 'url', val: string) => {
    const updated = [...socialLinks];
    updated[i] = { ...updated[i], [field]: val };
    onChange({ ...config, socialLinks: updated });
  };
  const addSocial = () => onChange({ ...config, socialLinks: [...socialLinks, { platform: 'LinkedIn', url: '' }] });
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
                        { s: '#1a3d2b', e: '#065f46' },
                        { s: '#0f766e', e: '#0891b2' },
                        { s: '#1e40af', e: '#1e3a8a' },
                        { s: '#3730a3', e: '#7c3aed' },
                        { s: '#374151', e: '#111827' },
                        { s: '#b45309', e: '#92400e' },
                      ].map(g => {
                        const active = (config.background || '#1a3d2b') === g.s && (config.backgroundEnd || '#065f46') === g.e;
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
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.background || '#1a3d2b' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.background || '#1a3d2b'}</span>
                        <input type="color" value={config.background || '#1a3d2b'} onChange={e => onChange({ ...config, background: e.target.value })} className="hidden" />
                      </label>
                    </div>
                    <button
                      onClick={() => onChange({ ...config, background: config.backgroundEnd || '#065f46', backgroundEnd: config.background || '#1a3d2b' })}
                      className="mb-0.5 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 hover:bg-green-50 transition"
                    >
                      <ArrowLeftRight size={15} className="text-green-500" />
                    </button>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Secondary color</label>
                      <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: config.backgroundEnd || '#065f46' }}>
                          <Pencil size={13} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{config.backgroundEnd || '#065f46'}</span>
                        <input type="color" value={config.backgroundEnd || '#065f46'} onChange={e => onChange({ ...config, backgroundEnd: e.target.value })} className="hidden" />
                      </label>
                    </div>
                  </div>
                </>
              )}

              {id === 'personal' && (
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
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="John" value={config.firstName || ''} onChange={e => onChange({ ...config, firstName: e.target.value, fullName: `${e.target.value} ${config.lastName || ''}`.trim() })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input type="text" placeholder="Carlson" value={config.lastName || ''} onChange={e => onChange({ ...config, lastName: e.target.value, fullName: `${config.firstName || ''} ${e.target.value}`.trim() })} className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                    <input type="text" placeholder="e.g. Account Manager" value={config.title || ''} onChange={e => onChange({ ...config, title: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">About Me</label>
                    <textarea placeholder="A short bio about yourself…" value={config.bio || ''} onChange={e => onChange({ ...config, bio: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </>
              )}

              {id === 'contact' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-red-500">*</span></label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={config.phone || ''} onChange={e => onChange({ ...config, phone: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" placeholder="john@example.com" value={config.email || ''} onChange={e => onChange({ ...config, email: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input type="url" placeholder="https://example.com" value={config.website || ''} onChange={e => onChange({ ...config, website: e.target.value })} className={inputClass} />
                  </div>
                </>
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

              {id === 'company' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                    <input type="text" placeholder="e.g. Acme Corp" value={config.company || ''} onChange={e => onChange({ ...config, company: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <input type="text" placeholder="e.g. Sales & Marketing" value={config.department || ''} onChange={e => onChange({ ...config, department: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Website</label>
                    <input type="url" placeholder="https://company.com" value={config.companyUrl || ''} onChange={e => onChange({ ...config, companyUrl: e.target.value })} className={inputClass} />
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
                  <input type="text" placeholder="e.g. My vCard QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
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
                  <input type="text" placeholder="e.g. Business Cards" value={config.folderName || ''} onChange={e => onChange({ ...config, folderName: e.target.value })} className={inputClass} />
                </div>
              )}

            </div>
          )}
        </div>
      ))}

    </div>
  );
};
