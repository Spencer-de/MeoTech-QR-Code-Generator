import { QRType, QRConfiguration } from '../types';
import { Apple, Smartphone, Globe, Wifi, FileText, Music, Video, Image, Link2, Menu as MenuIcon, Briefcase, User, MessageCircle, Instagram, Facebook, Play, ChevronRight, UtensilsCrossed, MapPin, Clock, SkipBack, SkipForward, Send, Phone, Mail, ArrowRight } from 'lucide-react';

interface FormPreviewProps {
  type: QRType;
  config: QRConfiguration;
  colors: { foreground: string; background: string };
}

const WELCOME_TYPES = new Set(['apps', 'coupon', 'pdf', 'images', 'links', 'mp3', 'video', 'facebook', 'instagram', 'social', 'vcard', 'menu']);

export const FormPreview = ({ type, config, colors }: FormPreviewProps) => {
  const hasData = Object.values(config).some(v => v && (typeof v !== 'object' || (Array.isArray(v) && v.length > 0)));

  if (!hasData) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
        <Smartphone size={32} className="text-gray-300" />
        <p className="text-center text-[11px] text-gray-400 leading-relaxed">
          Fill in the fields on the left<br />to see your preview
        </p>
      </div>
    );
  }

  const renderContent = () => {
    switch (type) {
      case 'apps':
        return <AppsPreview config={config} />;
      case 'website':
        return <WebsitePreview config={config} />;
      case 'wifi':
        return <WiFiPreview config={config} />;
      case 'vcard':
        return <VCardPreview config={config} />;
      case 'business':
        return <BusinessPreview config={config} />;
      case 'coupon':
        return <CouponPreview config={config} />;
      case 'menu':
        if (config.menuMode === 'pdf') return <FilePreview config={config} type="pdf" />;
        if (config.menuMode === 'link') return <WebsitePreview config={config} />;
        return <MenuPreview config={config} />;
      case 'links':
        return <LinksPreview config={config} />;
      case 'facebook':
      case 'instagram':
      case 'social':
        return <SocialPreview config={config} type={type} />;
      case 'pdf':
        return <FilePreview config={config} type={type} />;
      case 'mp3':
        return <MP3Preview config={config} />;
      case 'video':
        return <VideoPreview config={config} />;
      case 'images':
        return <ImagesPreview config={config} />;
      case 'whatsapp':
        return <WhatsAppPreview config={config} />;
      default:
        return null;
    }
  };

  const bgEnd = config.backgroundEnd || '#f0e6ff';
  const bgGradient = `linear-gradient(180deg, ${colors.background} 0%, ${bgEnd} 100%)`;

  return (
    <div className="h-full overflow-y-auto text-sm" style={{ background: bgGradient }}>
      {config.welcomeImageUrl && WELCOME_TYPES.has(type) && (
        <div className="relative w-full shrink-0" style={{ height: 160 }}>
          <img src={config.welcomeImageUrl} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-white/80 border-t-transparent" style={{ animation: 'spin 1s linear infinite' }} />
            <p className="text-white text-[10px] font-medium tracking-widest uppercase">Welcome Screen</p>
          </div>
        </div>
      )}
      {renderContent()}
    </div>
  );
};

/* ── App Preview ── */
function AppsPreview({ config }: { config: QRConfiguration }) {
  const bgStart  = config.background    || '#527AC9';
  const bgEnd    = config.backgroundEnd || '#7EC09F';
  const gradient = `linear-gradient(160deg, ${bgStart} 0%, ${bgEnd} 100%)`;

  return (
    <div className="flex flex-col min-h-full" style={{ background: gradient }}>
      <div className="pt-12 pb-14 text-center px-4">
        <p className="font-bold text-sm text-white drop-shadow-sm">{config.appName || 'App Name'}</p>
        <p className="text-[11px] text-white/70 mt-0.5">{config.developer || 'Developer'}</p>
      </div>

      <div className="bg-white rounded-t-3xl px-5 pt-5 pb-5 flex flex-col items-center">
        <div className="-mt-14 mb-3 bg-white rounded-2xl p-1.5 shadow-md border border-gray-100 shrink-0">
          {config.appLogoUrl ? (
            <img src={config.appLogoUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
          ) : (
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <Smartphone size={28} className="text-white" />
            </div>
          )}
        </div>

        {config.appDescription && (
          <p className="text-[11px] text-gray-500 text-center leading-relaxed mb-4 px-1 w-full break-words overflow-hidden">{config.appDescription}</p>
        )}
        {!config.appDescription && <div className="mb-3" />}

        <div className="w-full space-y-2.5">
          {config.iosUrl && (
            <div className="flex items-center gap-3 py-2.5 px-5 bg-black rounded-full">
              <Apple size={20} className="text-white shrink-0" />
              <div>
                <p className="text-white text-[9px] leading-none opacity-70">Download on the</p>
                <p className="text-white font-bold text-[13px] leading-tight">App Store</p>
              </div>
            </div>
          )}
          {config.androidUrl && (
            <div className="flex items-center gap-3 py-2.5 px-5 bg-black rounded-full">
              <Play size={17} className="text-white shrink-0" fill="currentColor" />
              <div>
                <p className="text-white text-[9px] leading-none opacity-70">Get it on</p>
                <p className="text-white font-bold text-[13px] leading-tight">Google Play</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {config.website && (
        <div className="flex-1 flex items-start pt-3 px-5">
          <div className="w-full flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-sm">
            <Globe size={15} className="text-gray-400 shrink-0" />
            <span className="text-[11px] text-blue-500 truncate">{config.website}</span>
          </div>
        </div>
      )}
      {!config.website && <div className="flex-1" />}
    </div>
  );
}

/* ── Website Preview ── */
function WebsitePreview({ config }: { config: QRConfiguration }) {
  const bg  = config.bgColor || '#f97316';
  const url = config.url     || 'https://www.mywebsite.com/';

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="px-4 pt-6 pb-10 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5 w-full max-w-[90%]">
          <Globe size={11} className="text-white/80 shrink-0" />
          <span className="text-white text-[11px] truncate font-medium">{url}</span>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl -mt-6 px-4 pt-5 pb-4 space-y-3">
        <div className="w-full h-28 bg-gray-100 rounded-2xl flex items-center justify-center">
          <Image size={24} className="text-gray-300" />
        </div>
        <div className="space-y-2 pt-1">
          <div className="h-3 bg-gray-200 rounded-full w-4/5" />
          <div className="h-3 bg-gray-200 rounded-full w-3/5" />
          <div className="h-3 bg-gray-200 rounded-full w-2/3" />
        </div>
        <div className="h-9 bg-gray-200 rounded-xl w-full mt-2" />
      </div>
    </div>
  );
}

/* ── WiFi Preview ── */
function WiFiPreview({ config }: { config: QRConfiguration }) {
  const networkName = config.networkName || 'Wi-Fi';
  const bg = '#4f6ef7';

  return (
    <div className="flex flex-col min-h-full items-center justify-center px-5 py-10" style={{ backgroundColor: bg }}>
      <div className="w-full bg-white rounded-3xl px-5 py-6 flex flex-col items-center gap-4 shadow-xl">
        <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center">
          <Wifi size={42} className="text-indigo-400" />
        </div>
        <p className="font-bold text-gray-900 text-[14px] text-center leading-snug px-2">
          Join the "{networkName}" Wi-fi network?
        </p>
        {config.securityType && config.securityType !== 'nopass' && (
          <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-500">{config.securityType} secured</span>
        )}
        {config.hiddenNetwork && (
          <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-500">Hidden network</span>
        )}
        <div className="w-full py-3 rounded-2xl text-center font-bold text-white text-sm" style={{ backgroundColor: bg }}>
          Connect
        </div>
        <div className="w-full py-2.5 rounded-2xl text-center font-semibold text-sm border-2" style={{ borderColor: bg, color: bg }}>
          Close
        </div>
      </div>
    </div>
  );
}

/* ── VCard Preview ── */
function VCardPreview({ config }: { config: QRConfiguration }) {
  const bg   = config.background || config.bgColor || '#1a3d2b';
  const name = config.fullName || (config.firstName ? `${config.firstName} ${config.lastName || ''}`.trim() : 'John Carlson');
  const title = config.title   || 'Account Manager';
  const bio   = config.bio     || '';

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="flex flex-col items-center pt-6 pb-12 px-4" style={{ backgroundColor: bg }}>
        {config.profileImageUrl ? (
          <img src={config.profileImageUrl} alt="" className="w-16 h-16 rounded-full object-cover border-4 border-white/30 shadow-md" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center shadow-md">
            <User size={28} className="text-white/70" />
          </div>
        )}
        <p className="font-black text-white text-[16px] mt-2 leading-tight">{name}</p>
        <p className="text-white/70 text-[12px] mt-0.5">{title}</p>
        {config.company && <p className="text-white/60 text-[11px] mt-0.5">{config.company}{config.department ? ` · ${config.department}` : ''}</p>}
      </div>

      <div className="flex-1 bg-white rounded-t-3xl -mt-8 px-4 pt-4 pb-4">
        <div className="flex justify-center gap-4 mb-4">
          {[{ Icon: Phone, label: 'Call' }, { Icon: Mail, label: 'Email' }, { Icon: MapPin, label: 'Map' }].map(({ Icon: Ic, label: lbl }) => (
            <div key={lbl} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center shadow-sm">
                <Ic size={16} className="text-gray-500" />
              </div>
              <span className="text-[9px] text-gray-400">{lbl}</span>
            </div>
          ))}
        </div>

        {bio && (
          <p className="text-[11px] text-gray-600 leading-relaxed text-center mb-3 px-2">{bio}</p>
        )}

        <div className="space-y-2 border-t border-gray-100 pt-3">
          {config.phone && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <Phone size={12} className="text-gray-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">Phone</p>
                <p className="text-[12px] text-gray-700 font-medium">{config.phone}</p>
              </div>
            </div>
          )}
          {config.email && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <Mail size={12} className="text-gray-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">Email</p>
                <p className="text-[12px] text-gray-700 font-medium truncate max-w-[140px]">{config.email}</p>
              </div>
            </div>
          )}
          {config.website && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <Globe size={12} className="text-gray-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">Website</p>
                <p className="text-[12px] text-blue-500 font-medium truncate max-w-[140px]">{config.website}</p>
              </div>
            </div>
          )}
          {(config.address || config.city) && (
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={12} className="text-gray-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">Address</p>
                <p className="text-[12px] text-gray-700 font-medium leading-snug">{[config.address, config.city, config.country].filter(Boolean).join(', ')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Business Preview ── */
function BusinessPreview({ config }: { config: QRConfiguration }) {
  const bg = config.background || config.bgColor || '#1e40af';
  const name = config.businessName || 'Business Name';
  const tagline = config.tagline || '';
  const actionLabel = config.actionLabel || 'View Menu';
  const hours: Record<string, { open: string; close: string; closed: boolean }> = config.openingHours || {};
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="px-4 pt-5 pb-10 text-center" style={{ backgroundColor: bg }}>
        {config.logoUrl ? (
          <img src={config.logoUrl} alt="" className="w-14 h-14 rounded-2xl object-cover mx-auto mb-2 border-2 border-white/40" />
        ) : (
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-2">
            <Briefcase size={24} className="text-white" />
          </div>
        )}
        <p className="font-black text-white text-base leading-tight">{name}</p>
        {tagline && <p className="text-white/70 text-[11px] mt-1">{tagline}</p>}
        {config.businessCategory && <p className="text-white/50 text-[10px] mt-0.5">{config.businessCategory}</p>}
      </div>

      <div className="flex-1 bg-white rounded-t-3xl -mt-6 px-4 pt-4 pb-4 space-y-3">
        {config.businessPhotoUrl ? (
          <img src={config.businessPhotoUrl} alt="" className="w-full h-28 object-cover rounded-2xl" />
        ) : (
          <div className="w-full h-28 bg-gray-100 rounded-2xl flex items-center justify-center">
            <Image size={24} className="text-gray-300" />
          </div>
        )}

        <div className="w-full py-2 rounded-xl text-center font-bold text-sm text-white" style={{ backgroundColor: bg }}>
          {actionLabel}
        </div>

        {Object.keys(hours).length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Clock size={10} /> Opening Hours
            </p>
            {days.filter(d => hours[d]).slice(0, 4).map(day => {
              const h = hours[day];
              return (
                <div key={day} className="flex justify-between text-[11px]">
                  <span className="text-gray-500">{day.slice(0, 3)}</span>
                  <span className={h.closed ? 'text-red-400' : 'text-gray-700 font-medium'}>
                    {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {config.address && (
          <div className="flex items-start gap-1.5 text-[11px] text-gray-500">
            <MapPin size={12} className="mt-0.5 shrink-0 text-gray-400" />
            <span>{config.address}{config.city ? `, ${config.city}` : ''}</span>
          </div>
        )}
        {config.phone && (
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <Phone size={12} className="shrink-0 text-gray-400" />
            <span>{config.phone}</span>
          </div>
        )}
        {config.email && (
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <Mail size={12} className="shrink-0 text-gray-400" />
            <span className="truncate">{config.email}</span>
          </div>
        )}
        {config.businessUrl && (
          <div className="flex items-center gap-1.5 text-[11px]">
            <Globe size={12} className="shrink-0 text-gray-400" />
            <span className="text-blue-500 truncate">{config.businessUrl}</span>
          </div>
        )}
        {config.aboutText && (
          <div className="pt-1 border-t border-gray-100">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">About</p>
            <p className="text-[11px] text-gray-600 leading-relaxed">{config.aboutText}</p>
          </div>
        )}
        {config.facilities && config.facilities.length > 0 && (
          <div className="pt-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Facilities</p>
            <div className="flex flex-wrap gap-1">
              {(config.facilities as string[]).map((f) => (
                <span key={f} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[9px] font-medium">{f}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Coupon Preview ── */
function CouponPreview({ config }: { config: QRConfiguration }) {
  const bg      = config.bgColor     || '#7c3aed';
  const accent  = config.accentColor || '#d4f03c';
  const store   = config.storeName   || 'My Store';
  const disc    = config.discount    || '25% OFF';
  const desc    = config.description || 'Available on all our products for a limited time only!';

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <p className="text-white font-bold text-[13px] leading-tight truncate flex-1 mr-2">{store}</p>
        <div className="w-8 h-8 rounded-xl border border-white/30 flex items-center justify-center shrink-0">
          <FileText size={14} className="text-white" />
        </div>
      </div>

      <div className="mx-3 rounded-2xl overflow-hidden mb-3" style={{ height: 110 }}>
        {config.heroImageUrl ? (
          <img src={config.heroImageUrl} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #6d28d9 50%, #7c3aed 100%)' }}>
            <div className="absolute inset-0 opacity-20">
              {['#f472b6','#60a5fa','#34d399','#fbbf24'].map((c, i) => (
                <div key={i} className="absolute rounded-lg rotate-12" style={{ width: 40, height: 40, backgroundColor: c, top: `${10 + i * 18}%`, left: `${15 + i * 20}%`, transform: `rotate(${i * 25}deg)` }} />
              ))}
            </div>
            <p className="text-white/60 text-[10px] font-semibold tracking-widest uppercase z-10">Holiday</p>
            <p className="text-white font-black text-xl z-10 leading-none">SALE</p>
          </div>
        )}
      </div>

      <div className="flex justify-center mb-3 px-3">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full shadow-md" style={{ backgroundColor: accent }}>
          <FileText size={13} className="text-gray-800 shrink-0" />
          <span className="font-black text-sm text-gray-900">{disc}</span>
        </div>
      </div>

      <div className="mx-3 bg-white rounded-2xl overflow-hidden shadow-lg">
        <div className="px-4 pt-4 pb-2 text-center space-y-1">
          {config.title && <p className="font-bold text-[13px] text-gray-700">{config.title}</p>}
          <p className="font-black text-xl text-gray-900">{disc}</p>
          <p className="text-[11px] text-gray-500 leading-relaxed">{desc}</p>
        </div>

        {config.couponCode && (
          <div className="mx-4 mb-2 border border-dashed border-gray-300 rounded-xl px-4 py-2 text-center">
            <p className="text-[9px] text-gray-400 mb-0.5">Coupon Code</p>
            <p className="font-black text-gray-900 text-sm tracking-widest">{config.couponCode}</p>
          </div>
        )}

        {config.expiryDate && (
          <p className="text-center text-[10px] text-gray-400 pb-2">Expires: {config.expiryDate}</p>
        )}

        <div className="relative flex items-center my-2 px-1">
          <div className="w-4 h-4 rounded-full shrink-0 -ml-2" style={{ backgroundColor: bg }} />
          <div className="flex-1 border-t-2 border-dashed border-gray-300 mx-1" />
          <div className="w-4 h-4 rounded-full shrink-0 -mr-2" style={{ backgroundColor: bg }} />
        </div>

        <div className="px-4 pb-4">
          <div className="w-full py-2.5 rounded-xl text-center font-black text-sm text-gray-900 tracking-wide" style={{ backgroundColor: accent }}>
            GET COUPON
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Menu Preview ── */
function MenuPreview({ config }: { config: QRConfiguration }) {
  const items: { name: string; price: string; description: string }[] = config.items || [];
  const bgStart = config.background || '#b85c2c';
  const bgEnd   = config.backgroundEnd || bgStart;
  const headerBg = bgStart;

  return (
    <div className="flex flex-col min-h-full bg-gray-50">
      <div className="flex flex-col items-center pt-6 pb-5" style={{ backgroundColor: headerBg }}>
        <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center">
          {config.logoUrl ? (
            <img src={config.logoUrl} alt="" className="w-full h-full rounded-full object-cover" />
          ) : (
            <div className="w-full h-full rounded-full bg-amber-50 flex items-center justify-center">
              <UtensilsCrossed size={28} className="text-amber-600" />
            </div>
          )}
        </div>
      </div>

      <div className="bg-white px-4 py-3 text-center shadow-sm">
        <p className="font-bold text-[15px] text-gray-900">{config.restaurantName || 'Restaurant Name'}</p>
        {config.description && (
          <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">{config.description}</p>
        )}
      </div>

      <div className="flex-1 bg-white mt-2">
        {items.filter(i => i.name).map((item, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex-1 min-w-0">
              <span className="text-sm font-medium text-gray-800">{item.name}</span>
              {item.description && <p className="text-[10px] text-gray-400 truncate">{item.description}</p>}
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-2">
              {item.price && <span className="text-sm font-semibold text-gray-700">{item.price}</span>}
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="flex items-center justify-center py-6 gap-2 text-gray-300">
            <MenuIcon size={16} />
            <span className="text-xs">No categories yet</span>
          </div>
        )}
      </div>

      {bgEnd !== bgStart && (
        <div className="h-2" style={{ background: `linear-gradient(to right, ${bgStart}, ${bgEnd})` }} />
      )}
    </div>
  );
}

/* ── Links Preview ── */
function LinksPreview({ config }: { config: QRConfiguration }) {
  const bg    = config.background || config.bgColor || '#14b8a6';
  const name  = config.displayName || 'Jenny Leslie';
  const bio   = config.bio         || '';
  const links: { title: string; url: string }[] = config.links || [];
  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];
  const sampleLinks = links.length > 0 ? links : [
    { title: "Jenny's Make up", url: '#' },
    { title: 'Instagram Profile', url: '#' },
    { title: 'TikTok Videos', url: '#' },
    { title: 'Trip to Costa Rica', url: '#' },
  ];

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="flex flex-col items-center pt-5 pb-5 px-4">
        {config.profileImageUrl ? (
          <img src={config.profileImageUrl} alt="" className="w-16 h-16 rounded-full object-cover border-4 border-white/40 shadow-md" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-white/30 border-4 border-white/40 flex items-center justify-center shadow-md">
            <User size={28} className="text-white/70" />
          </div>
        )}
        <p className="font-black text-white text-[15px] mt-2">{name}</p>
        {bio && <p className="text-white/80 text-[11px] mt-1 text-center leading-relaxed px-4">{bio}</p>}
      </div>

      <div className="flex-1 bg-white rounded-t-2xl px-4 pt-4 pb-4 space-y-2.5">
        {sampleLinks.slice(0, 4).map((link, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-3 rounded-2xl" style={{ backgroundColor: bg }}>
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <Link2 size={13} className="text-white" />
              </div>
              <span className="text-white font-semibold text-[12px] truncate max-w-[120px]">{link.title}</span>
            </div>
            <ArrowRight size={14} className="text-white/70 shrink-0" />
          </div>
        ))}
        {socialLinks.length > 0 && (
          <div className="pt-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Social</p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.slice(0, 4).map((sl, i) => (
                <span key={i} className="px-2.5 py-1 rounded-full text-[10px] font-semibold text-white" style={{ backgroundColor: bg }}>{sl.platform}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Social Preview ── */
function SocialPreview({ config, type }: { config: QRConfiguration; type: string }) {
  if (type === 'instagram') return <InstagramPreview config={config} />;
  if (type === 'facebook') return <FacebookPreview config={config} />;

  const bg = config.background || config.bgColor || '#e9d5ff';
  const name = config.displayName || 'Ariel Campbell';
  const bio = config.bio || '';
  const socialLinks: { platform: string; url: string }[] = config.socialLinks || [];
  const platformIcons: Record<string, typeof Link2> = { Facebook: Facebook, Instagram: Instagram };

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="flex flex-col items-center pt-6 pb-4 px-4">
        {config.profileImageUrl ? (
          <img src={config.profileImageUrl} alt="" className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center border-4 border-white shadow-md">
            <User size={28} className="text-white" />
          </div>
        )}
        <p className="font-black text-gray-900 text-[15px] mt-2">{name}</p>
        {bio && <p className="text-[11px] text-gray-600 text-center mt-1 leading-relaxed px-4">{bio}</p>}
        {config.website && <p className="text-[10px] text-blue-500 mt-1">{config.website}</p>}
        {config.profileUrl && (
          <div className="mt-3 w-full py-2 rounded-xl text-center font-bold text-xs text-white bg-purple-600">Follow</div>
        )}
      </div>
      <div className="bg-white rounded-2xl mx-3 mb-3 px-4 py-3 shadow-sm">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Find me on</p>
        {socialLinks.length > 0 ? socialLinks.slice(0, 4).map((link, i) => {
          const PlatIcon = platformIcons[link.platform] || Link2;
          return (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-b-0">
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <PlatIcon size={13} className="text-blue-600" />
              </div>
              <span className="text-[12px] font-medium text-gray-700">{link.platform}</span>
              <ChevronRight size={14} className="text-gray-300 ml-auto shrink-0" />
            </div>
          );
        }) : (
          <div className="flex items-center gap-3 py-1.5">
            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Link2 size={13} className="text-blue-600" />
            </div>
            <span className="text-[12px] font-medium text-gray-700">Social Link</span>
            <ChevronRight size={14} className="text-gray-300 ml-auto shrink-0" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Instagram Preview ── */
function InstagramPreview({ config }: { config: QRConfiguration }) {
  const name = config.pageName || config.displayName || 'Twin Treats Bakery';
  const username = (name.toLowerCase().replace(/\s+/g, ''));
  const bio = config.bio || '';
  const website = config.website || '';
  const posts = config.postsCount || '9';
  const followers = config.followersCount || '5,678';
  const following = config.followingCount || '9,101';
  const highlights = ['New', 'Reels', 'Story', 'Life'];
  const gridColors = ['#fecdd3', '#bbf7d0', '#bfdbfe', '#fde68a', '#f5d0fe', '#a5f3fc', '#fecaca', '#c7d2fe', '#d9f99d'];

  return (
    <div className="flex flex-col min-h-full bg-white">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
        <span className="font-bold text-gray-900 text-[12px] truncate max-w-[130px]">{username}</span>
        <div className="flex gap-1.5 shrink-0">
          <div className="w-3.5 h-3.5 border-2 border-gray-900 rounded-[3px]" />
          <div className="w-3.5 h-3.5 bg-gray-900 rounded-[3px]" />
        </div>
      </div>

      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center gap-3">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shrink-0">
            {config.profileImageUrl ? (
              <img src={config.profileImageUrl} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-white" />
            ) : (
              <div className="w-14 h-14 rounded-full bg-white border-2 border-white flex items-center justify-center">
                <User size={22} className="text-gray-400" />
              </div>
            )}
          </div>
          <div className="flex gap-2 flex-1">
            {[{ label: 'Posts', value: posts }, { label: 'Followers', value: followers }, { label: 'Following', value: following }].map(({ label: lbl, value }) => (
              <div key={lbl} className="flex flex-col items-center flex-1">
                <span className="font-bold text-gray-900 text-[12px]">{value}</span>
                <span className="text-[9px] text-gray-500">{lbl}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 space-y-0.5">
          <p className="font-bold text-gray-900 text-[11px]">{name}</p>
          {bio && <p className="text-[10px] text-gray-700 leading-snug">{bio}</p>}
          {website && <p className="text-[10px] text-blue-600 font-medium">{website}</p>}
        </div>
        <div className="flex gap-1.5 mt-2">
          {['Follow', 'Message', 'Shop'].map(btn => (
            <div key={btn} className="flex-1 py-1 bg-gray-100 rounded-lg text-center text-[9px] font-semibold text-gray-800">{btn}</div>
          ))}
          <div className="w-7 py-1 bg-gray-100 rounded-lg flex items-center justify-center">
            <ChevronRight size={11} className="text-gray-600" />
          </div>
        </div>
      </div>

      <div className="flex gap-3 px-4 pb-2 overflow-hidden">
        {highlights.map((h, i) => (
          <div key={i} className="flex flex-col items-center gap-1 shrink-0">
            <div className="w-10 h-10 rounded-full border border-gray-200 p-0.5">
              <div className="w-full h-full rounded-full" style={{ backgroundColor: gridColors[i % gridColors.length] }} />
            </div>
            <span className="text-[8px] text-gray-600">{h}</span>
          </div>
        ))}
      </div>

      <div className="flex border-t border-gray-200 mb-0.5">
        <div className="flex-1 py-1.5 flex items-center justify-center border-b-2 border-gray-900">
          <div className="grid grid-cols-3 gap-[2px] w-3.5">
            {[...Array(9)].map((_, i) => <div key={i} className="w-1 h-1 bg-gray-900 rounded-[1px]" />)}
          </div>
        </div>
        <div className="flex-1 py-1.5 flex items-center justify-center">
          <User size={13} className="text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-0.5">
        {gridColors.slice(0, 9).map((c, i) => (
          <div key={i} className="aspect-square" style={{ backgroundColor: c }} />
        ))}
      </div>
    </div>
  );
}

/* ── Facebook Preview ── */
function FacebookPreview({ config }: { config: QRConfiguration }) {
  const name = config.pageName || config.displayName || "Designer's World";
  const bio = config.bio || 'This is Best UI/UX designer & developer group community';

  const floaters: { color: string; Icon: typeof Link2; pos: { [k: string]: string } }[] = [
    { color: '#E1306C', Icon: Instagram, pos: { top: '6%', left: '5%' } },
    { color: '#1DA1F2', Icon: Link2,     pos: { top: '8%', right: '6%' } },
    { color: '#FF0000', Icon: Play,      pos: { top: '28%', left: '3%' } },
    { color: '#25D366', Icon: MessageCircle, pos: { top: '26%', right: '4%' } },
    { color: '#0077B5', Icon: Briefcase, pos: { bottom: '30%', left: '6%' } },
    { color: '#FF4500', Icon: Link2,     pos: { bottom: '32%', right: '5%' } },
    { color: '#7c3aed', Icon: Music,     pos: { bottom: '15%', left: '13%' } },
    { color: '#14b8a6', Icon: Globe,     pos: { bottom: '14%', right: '12%' } },
  ];

  return (
    <div className="flex flex-col min-h-full relative" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {floaters.map(({ color, Icon, pos }, i) => (
        <div key={i} className="absolute w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={{ backgroundColor: color, opacity: 0.8, ...pos }}>
          <Icon size={18} className="text-white" />
        </div>
      ))}
      <div className="flex flex-col items-center justify-center flex-1 gap-4 px-5 py-10 z-10">
        <div className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl" style={{ backgroundColor: '#1877F2' }}>
          <Facebook size={40} className="text-white" />
        </div>
        <p className="font-black text-white text-[16px] text-center leading-tight drop-shadow-sm">{name}</p>
        <p className="text-white/80 text-[11px] text-center leading-relaxed">{bio}</p>
        {config.profileUrl && (
          <div className="mt-1 px-5 py-2.5 rounded-2xl font-bold text-white text-sm shadow-lg" style={{ backgroundColor: '#1877F2' }}>
            Go to our Facebook page
          </div>
        )}
        {!config.profileUrl && (
          <div className="mt-1 px-5 py-2.5 rounded-2xl font-bold text-white text-sm shadow-lg" style={{ backgroundColor: '#1877F2' }}>
            Go to our Facebook page
          </div>
        )}
      </div>
    </div>
  );
}

/* ── File Preview (PDF) ── */
function FilePreview({ config }: { config: QRConfiguration; type: string }) {
  const bg      = config.background || config.bgColor || '#0891b2';
  const company = config.companyName     || 'Enterprise Inc.';
  const title   = config.pdfTitle        || 'Annual Report';
  const desc    = config.pdfDescription  || 'Our best year yet! See how we achieved record-breaking success in our annual report';

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="px-5 pt-5 pb-10">
        <p className="text-white/70 text-[11px] font-medium mb-1">{company}</p>
        <p className="font-black text-white text-[18px] leading-tight">{title}</p>
        <p className="text-white/80 text-[11px] mt-2 leading-relaxed">{desc}</p>
      </div>

      <div className="flex-1 bg-[#fdf6e3] rounded-t-3xl -mt-6 px-4 pt-4 pb-4 flex flex-col">
        <div className="flex-1 rounded-2xl overflow-hidden mb-4" style={{ minHeight: 120 }}>
          {config.coverImageUrl ? (
            <img src={config.coverImageUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-amber-50" style={{ minHeight: 120 }}>
              <FileText size={36} className="text-gray-300" />
            </div>
          )}
        </div>

        {config.fileUrl && (
          <p className="text-[10px] text-gray-400 text-center truncate px-2 mb-2">{config.fileUrl}</p>
        )}

        <div className="flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white text-sm" style={{ backgroundColor: '#f97316' }}>
          <FileText size={16} className="text-white" />
          View PDF
        </div>
      </div>
    </div>
  );
}

/* ── Images Preview ── */
function ImagesPreview({ config }: { config: QRConfiguration }) {
  const images: string[] = (config.imageUrls || []).filter(Boolean);
  const bg    = config.background || config.bgColor || '#5cb85c';
  const title = config.galleryTitle || 'My Gallery';
  const desc  = config.galleryDescription || '';

  return (
    <div className="flex flex-col min-h-full bg-gray-100">
      <div className="px-4 pt-5 pb-8 text-center" style={{ backgroundColor: bg }}>
        <p className="font-black text-white text-lg leading-tight">{title}</p>
        {desc && <p className="text-white/80 text-[11px] mt-1.5 leading-relaxed">{desc}</p>}
        <div className="mt-3 inline-block border-2 border-white/60 rounded-xl px-5 py-1.5">
          <span className="text-white font-semibold text-xs">View More</span>
        </div>
      </div>

      <svg viewBox="0 0 300 24" className="w-full -mt-px block" style={{ fill: bg }}>
        <path d="M0,24 L0,12 Q75,0 150,12 Q225,24 300,12 L300,24 Z" />
      </svg>

      <div className="flex-1 bg-white -mt-px">
        {images.length > 0 ? (
          <>
            <img src={images[0]} alt="" className="w-full object-cover" style={{ maxHeight: 200 }} />
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-1 p-1">
                {images.slice(1).map((src, i) => (
                  <img key={i} src={src} alt="" className="w-full aspect-square object-cover rounded" />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 gap-2 text-gray-300">
            <Image size={28} />
            <span className="text-xs">No images uploaded yet</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── MP3 Preview ── */
function MP3Preview({ config }: { config: QRConfiguration }) {
  const bg    = config.background || config.bgColor || '#7c3aed';
  const title = config.trackTitle    || 'Night Drive';
  const artist= config.artistName    || 'The Best Driving Music';
  const cover = config.coverArtUrl   || '';
  const desc  = config.trackDescription || '';

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: bg }}>
      <div className="flex justify-center pt-8 pb-4 px-6">
        {cover ? (
          <img src={cover} alt="" className="w-36 h-36 rounded-2xl object-cover shadow-2xl" />
        ) : (
          <div className="w-36 h-36 rounded-2xl bg-white/20 flex items-center justify-center shadow-2xl">
            <Music size={48} className="text-white/60" />
          </div>
        )}
      </div>

      <div className="text-center px-4 pb-2">
        <p className="font-black text-white text-lg leading-tight">{title}</p>
        <p className="text-white/70 text-[12px] mt-1">{artist}</p>
        {desc && <p className="text-white/60 text-[11px] mt-2 leading-relaxed">{desc}</p>}
      </div>

      <div className="px-6 pb-4">
        <div className="h-1 rounded-full bg-white/30 overflow-hidden">
          <div className="h-full rounded-full bg-white w-2/5" />
        </div>
        <div className="flex justify-between text-[10px] text-white/50 mt-1">
          <span>1:24</span><span>3:47</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 pb-5">
        <button className="text-white/60"><SkipBack size={22} /></button>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
          <Play size={20} className="text-purple-700 ml-0.5" fill="currentColor" />
        </div>
        <button className="text-white/60"><SkipForward size={22} /></button>
      </div>

      <div className="flex justify-center pb-5">
        <div className="border border-white/40 rounded-xl px-5 py-1.5">
          <span className="text-white text-xs font-semibold">View More Songs</span>
        </div>
      </div>
    </div>
  );
}

/* ── WhatsApp Preview ── */
function WhatsAppPreview({ config }: { config: QRConfiguration }) {
  const message = config.whatsappMessage || 'Hello! I\'d like to get in touch.';

  return (
    <div className="flex flex-col min-h-full">
      <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: '#075E54' }}>
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <MessageCircle size={16} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-[13px]">{config.phone || '+1 (555) 000-0000'}</p>
          <p className="text-white/60 text-[10px]">Tap to open WhatsApp</p>
        </div>
      </div>

      <div className="flex-1 px-3 py-4 space-y-2" style={{ backgroundColor: '#ECE5DD' }}>
        <div className="flex justify-start">
          <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 max-w-[75%] shadow-sm">
            <p className="text-[11px] text-gray-700">Hi! How can I help you? 👋</p>
            <p className="text-[9px] text-gray-400 text-right mt-0.5">10:30</p>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="rounded-2xl rounded-tr-sm px-3 py-2 max-w-[80%] shadow-sm" style={{ backgroundColor: '#DCF8C6' }}>
            <p className="text-[11px] text-gray-800 leading-relaxed">{message}</p>
            <p className="text-[9px] text-gray-400 text-right mt-0.5">Now</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 border-t border-gray-200">
        <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[11px] text-gray-400">Type a message…</div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#25D366' }}>
          <Send size={14} className="text-white" />
        </div>
      </div>
    </div>
  );
}

/* ── Video Preview ── */
function VideoPreview({ config }: { config: QRConfiguration }) {
  const bg      = config.background || config.bgColor || '#5cb85c';
  const creator = config.creatorName      || '';
  const title   = config.videoTitle       || 'My Video';
  const desc    = config.videoDescription || '';
  const thumb   = config.thumbnailUrl     || '';

  return (
    <div className="flex flex-col min-h-full bg-gray-100">
      <div className="px-4 pt-5 pb-8" style={{ backgroundColor: bg }}>
        {creator && <p className="text-black/60 text-[11px] font-medium mb-1">{creator}</p>}
        <p className="font-black text-black text-[17px] leading-tight">{title}</p>
        {desc && <p className="text-black/70 text-[11px] mt-1.5 leading-relaxed">{desc}</p>}
        <div className="mt-3 inline-block border-2 border-black/30 rounded-xl px-5 py-1.5">
          <span className="text-black font-semibold text-xs">View more</span>
        </div>
      </div>

      <svg viewBox="0 0 300 24" className="w-full -mt-px block" style={{ fill: bg }}>
        <path d="M0,24 L0,12 Q75,0 150,12 Q225,24 300,12 L300,24 Z" />
      </svg>

      <div className="flex-1 bg-white -mt-px">
        <div className="relative mx-3 mt-2 rounded-xl overflow-hidden" style={{ height: 140 }}>
          {thumb ? (
            <img src={thumb} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <Video size={28} className="text-gray-400" />
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow">
              <Play size={18} className="text-gray-800 ml-0.5" fill="currentColor" />
            </div>
          </div>
        </div>
        {config.videoUrl && (
          <p className="text-[10px] text-blue-400 leading-relaxed px-4 py-2 truncate">{config.videoUrl}</p>
        )}
      </div>
    </div>
  );
}
