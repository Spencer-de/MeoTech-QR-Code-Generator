import { useState, useRef } from 'react';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import type { DotType, CornerDotType, CornerSquareType } from 'qr-code-styling';
import { QRType, QRConfiguration, BasicInfo, SocialLink, CustomLink, ViewId, SavedQRCode } from './types';
import { QRTypeSelector } from './components/QRTypeSelector';
import { FormRouter } from './components/QRForms/FormRouter';
import { FormPreview } from './components/FormPreview';
import { QRCustomizer } from './components/QRCustomizer';
import { StyledQR, type FrameStyle } from './components/StyledQR';
import { SOCIAL_PLATFORMS } from './constants/socialPlatforms';
import { Sidebar } from './components/Sidebar';
import { PhoneMockup } from './components/PhoneMockup';
import { QR_TYPES } from './constants/qrTypes';
import { generateQRValue } from './utils/qr';
import { addSavedCode } from './utils/storage';
import { AnalyticsView } from './components/views/AnalyticsView';
import { MyQRCodesView } from './components/views/MyQRCodesView';
import { AccountView } from './components/views/AccountView';
import { BillingView } from './components/views/BillingView';
import { ContactView } from './components/views/ContactView';
import { FaqsView } from './components/views/FaqsView';
import { type LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import {
  HelpCircle, Menu, ArrowRight, ArrowLeft, Download, Copy, Check, BookmarkPlus,
  X, ChevronRight, ClipboardList, FileText, Link2,
} from 'lucide-react';

type Step = 1 | 2 | 3;

const STEP_LABELS: Record<Step, string> = {
  1: 'Type of QR code',
  2: 'Content',
  3: 'QR design',
};

const VIEW_LABELS: Partial<Record<ViewId, string>> = {
  analytics: 'Analytics',
  'my-qr-codes': 'My QR Codes',
  account: 'My Account',
  billing: 'Billing & Plans',
  contact: 'Contact Us',
  faqs: 'FAQs',
};

function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? '#000000' : '#FFFFFF';
}

const SAMPLE_PREVIEWS: Record<QRType, QRConfiguration> = {
  website: { url: 'https://www.mywebsite.com/', bgColor: '#f97316' },
  wifi: { networkName: 'Guest WiFi', password: '••••••••', securityType: 'WPA' },
  vcard: { fullName: 'John Carlson', firstName: 'John', lastName: 'Carlson', title: 'Account Manager', company: 'Acme Corp', phone: '555-100-1000', email: 'john@acme.com', bgColor: '#1a3d2b', bio: 'As an account manager, I thrive on building lasting relationships and helping clients to succeed.' },
  pdf: { fileUrl: 'document.pdf', companyName: 'Enterprise Inc.', pdfTitle: 'Annual Report', pdfDescription: 'Our best year yet! See how we achieved record-breaking success in our annual report', bgColor: '#0891b2' },
  mp3: { audioUrl: 'song.mp3', trackTitle: 'Night Drive', artistName: 'The Midnight', bgColor: '#7c3aed' },
  video: { videoTitle: 'Cooking Tutorial', creatorName: "Emily's Kitchen", videoDescription: 'Watch our step-by-step cooking tutorial and learn to make a delicious meal in no time!', bgColor: '#5cb85c' },
  images: { galleryTitle: 'My Pictures', galleryDescription: "Capturing life's moments, one snapshot at a time. Join me!", bgColor: '#5cb85c' },
  business: { businessName: 'Boulangerie Pâtissier', tagline: 'Freshly baked happiness every day', actionLabel: 'View Menu', bgColor: '#1e40af', openingHours: { Monday: { open: '08:00', close: '18:00', closed: false }, Tuesday: { open: '08:00', close: '18:00', closed: false }, Wednesday: { open: '08:00', close: '18:00', closed: false }, Saturday: { open: '09:00', close: '16:00', closed: false }, Sunday: { open: '00:00', close: '00:00', closed: true } } },
  menu: { restaurantName: 'TastyFood', description: 'Fresh, flavorful, and nourishing dishes made with locally sourced ingredients', headerColor: '#b85c2c', items: [{ name: 'Starters', price: '', description: '' }, { name: 'Beverages', price: '', description: '' }, { name: 'Sweet Endings', price: '', description: '' }, { name: 'Nourishing', price: '', description: '' }] },
  coupon: { storeName: 'Video Games Store', title: 'Holiday Sale', discount: '25% OFF', description: 'Available on all our products for a limited time only!', couponCode: 'GAME25', bgColor: '#7c3aed', accentColor: '#d4f03c' },
  facebook: { profileUrl: 'https://facebook.com/page', pageName: "Designer's world (Ui/Ux)", displayName: "Designer's world", bio: "This is Best UI/UX designer & developer group community. Join us for tips, resources, and inspiration.", bgColor: '#e9d5ff' },
  instagram: { profileUrl: 'https://instagram.com/profile', pageName: 'Twin Treats Bakery', displayName: 'TwinTreats', bio: '🧁 Freshly baked happiness every day', website: 'www.twintreats.com', postsCount: '9', followersCount: '5,678', followingCount: '9,101', bgColor: '#e9d5ff' },
  whatsapp: { phone: '+15551234567', whatsappMessage: "Hello! I'd like to get in touch." },
  social: { profileUrl: 'https://social.page/me', displayName: 'Ariel Campbell', bio: 'Designer & creator.', bgColor: '#e9d5ff', socialLinks: [{ platform: 'Facebook', url: '' }] },
  apps: { appName: 'MyApp', developer: 'Dev Studio', appDescription: 'A beautiful app for everyone', iosUrl: 'https://apps.apple.com/app/...', androidUrl: 'https://play.google.com/store/apps/details?id=...', website: 'https://myapp.com' },
  links: { displayName: 'Jenny Leslie', bio: 'Join me on my social media journey for daily inspiration, positivity, and fun!', bgColor: '#14b8a6', links: [{ title: "Jenny's Make up", url: '#' }, { title: 'Instagram Profile', url: '#' }, { title: 'TikTok Videos', url: '#' }, { title: 'Trip to Costa Rica', url: '#' }] },
};

function QRCorners() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-0 w-8 h-8 border-l-[3px] border-t-[3px] border-blue-500" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-[3px] border-t-[3px] border-blue-500" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-[3px] border-b-[3px] border-blue-500" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-[3px] border-b-[3px] border-blue-500" />
    </div>
  );
}

const DEFAULT_BASIC_INFO: BasicInfo = {
  title: '',
  subtitle: '',
  description: '',
  profileImageUrl: '',
  bgColor: '#3b82f6',
  textColor: '#111827',
  buttonColor: '#3b82f6',
};

function App() {
  const [currentView, setCurrentView] = useState<ViewId>('create');
  const [step, setStep] = useState<Step>(1);
  const [selectedType, setSelectedType] = useState<QRType | null>(null);
  const [hoveredType, setHoveredType] = useState<QRType | null>(null);
  const [config, setConfig] = useState<QRConfiguration>({});
  const [colors, setColors] = useState({ foreground: '#000000', background: '#e8f4f8' });
  const [errorCorrection, setErrorCorrection] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [qrLogoUrl, setQrLogoUrl] = useState<string>('');
  const [basicInfo, setBasicInfo] = useState<BasicInfo>(DEFAULT_BASIC_INFO);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [customLinks, setCustomLinks] = useState<CustomLink[]>([]);
  const [dotType, setDotType] = useState<DotType>('square');
  const [cornerSquareType, setCornerSquareType] = useState<CornerSquareType>('square');
  const [cornerDotType, setCornerDotType] = useState<CornerDotType>('square');
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('none');
  const [copied, setCopied] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [phoneView, setPhoneView] = useState<'preview' | 'qrcode'>('preview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const requiredFields: Record<QRType, string[]> = {
    website: ['url'], wifi: ['networkName', 'password', 'securityType'],
    vcard: ['fullName', 'phone'], pdf: ['fileUrl'], mp3: ['audioUrl'],
    video: ['videoUrl'], images: ['imageUrls'], business: ['businessName', 'businessUrl'],
    menu: ['restaurantName', 'items'], coupon: ['title', 'discount'],
    facebook: ['profileUrl'], instagram: ['profileUrl'], whatsapp: ['phone'],
    social: ['profileUrl'], apps: [], links: ['links'],
  };

  const isFormValid = () => {
    if (!selectedType) return false;
    if (selectedType === 'apps') return !!(config['iosUrl']?.trim() || config['androidUrl']?.trim());
    if (selectedType === 'menu') {
      const mode = config['menuMode'];
      if (mode === 'pdf') return !!config['pdfUrl']?.trim();
      if (mode === 'link') return !!config['menuUrl']?.trim();
      return !!config['restaurantName']?.trim() && Array.isArray(config['items']) && config['items'].length > 0;
    }
    const required = requiredFields[selectedType] || [];
    return required.every((field) => {
      const value = config[field];
      if (Array.isArray(value)) return value.length > 0;
      return value && String(value).trim() !== '';
    });
  };

  const handleTypeSelect = (type: QRType) => {
    setSelectedType(type);
    setConfig({});
    if (type === 'menu') {
      setShowMenuModal(true);
      return;
    }
    setStep(2);
  };

  const goToCreate = () => {
    setCurrentView('create');
    setStep(1);
    setSelectedType(null);
    setConfig({});
    setShowMenuModal(false);
  };

  const qrValue = selectedType ? generateQRValue(selectedType, config) : '';
  const displayValue = qrValue || 'https://example.com';
  const selectedTypeConfig = selectedType ? QR_TYPES.find((t) => t.id === selectedType) : null;

  const svgToCanvas = (): Promise<HTMLCanvasElement> =>
    new Promise((resolve, reject) => {
      const svg = qrRef.current?.querySelector('svg');
      if (!svg) { reject(new Error('SVG not found')); return; }
      const serializer = new XMLSerializer();
      const blob = new Blob([serializer.serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512; canvas.height = 512;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = colors.background;
        ctx.fillRect(0, 0, 512, 512);
        ctx.drawImage(img, 0, 0, 512, 512);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image load failed')); };
      img.src = url;
    });

  const handleDownloadPNG = async () => {
    try {
      const canvas = await svgToCanvas();
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `qr-code-${Date.now()}.png`;
      link.click();
    } catch (e) { console.error(e); }
  };

  const handleDownloadSVG = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qr-code-${Date.now()}.svg`;
    link.click();
  };

  const handleCopy = async () => {
    try {
      const canvas = await svgToCanvas();
      canvas.toBlob((blob) => {
        if (!blob) return;
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } catch (e) { console.error(e); }
  };

  const handleSaveToLibrary = () => {
    if (!selectedType) return;
    const code: SavedQRCode = {
      id: Date.now().toString(),
      type: selectedType,
      name: basicInfo.title || selectedTypeConfig?.name || selectedType,
      value: displayValue,
      colors,
      createdAt: new Date().toISOString(),
      scanCount: 0,
    };
    addSavedCode(code);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const LiveQR = ({ size = 170 }: { size?: number }) => (
    <div className="relative">
      <QRCode
        value={displayValue}
        size={size}
        fgColor={colors.foreground}
        bgColor={colors.background}
        level={errorCorrection}
        imageSettings={qrLogoUrl ? { src: qrLogoUrl, height: Math.round(size * 0.22), width: Math.round(size * 0.22), excavate: true } : undefined}
      />
      <QRCorners />
    </div>
  );

  const LandingPagePreview = () => {
    const hasProfile = !!basicInfo.profileImageUrl;
    const hasSocials = socialLinks.some(l => l.url.trim());
    const hasLinks = customLinks.some(l => l.title.trim());
    const hasContent = basicInfo.title || hasSocials || hasLinks;
    return (
      <div className="h-full overflow-y-auto text-sm" style={{ backgroundColor: '#f5f5f7' }}>
        <div className="h-16 shrink-0 relative" style={{ backgroundColor: basicInfo.bgColor }}>
          {hasProfile && (
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-10">
              <img
                src={basicInfo.profileImageUrl}
                alt="Profile"
                className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-md"
              />
            </div>
          )}
        </div>
        <div className={`px-4 pb-3 text-center ${hasProfile ? 'pt-12' : 'pt-4'}`} style={{ color: basicInfo.textColor }}>
          {basicInfo.title && <p className="font-bold text-base leading-tight">{basicInfo.title}</p>}
          {basicInfo.subtitle && <p className="text-xs text-gray-500 mt-0.5">{basicInfo.subtitle}</p>}
          {basicInfo.description && <p className="text-xs text-gray-400 mt-2 leading-relaxed">{basicInfo.description}</p>}
          {!hasContent && (
            <p className="text-xs text-gray-400 mt-2">Fill in Basic Information,<br />Social Media and Links above.</p>
          )}
        </div>
        {hasSocials && (
          <div className="flex justify-center flex-wrap gap-2 px-4 mb-3">
            {socialLinks.filter(l => l.url.trim()).map(link => {
              const platform = SOCIAL_PLATFORMS.find(p => p.id === link.platform);
              const Icon = platform ? (Icons as unknown as Record<string, LucideIcon>)[platform.icon] : null;
              return Icon ? (
                <div
                  key={link.id}
                  className="w-8 h-8 rounded-full flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: basicInfo.bgColor }}
                >
                  <Icon size={14} color={getContrastColor(basicInfo.bgColor)} />
                </div>
              ) : null;
            })}
          </div>
        )}
        {hasLinks && (
          <div className="px-4 space-y-2 mb-4">
            {customLinks.filter(l => l.title.trim()).map(link => (
              <div
                key={link.id}
                className="py-2.5 px-4 rounded-xl text-center text-xs font-semibold shadow-sm"
                style={{ backgroundColor: basicInfo.buttonColor, color: getContrastColor(basicInfo.buttonColor) }}
              >
                {link.title}
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-col items-center gap-2 pb-5">
          <div className="w-px h-5 bg-gray-200" />
          <div className="relative">
            <QRCode
              value={displayValue}
              size={80}
              fgColor={colors.foreground}
              bgColor={colors.background}
              level={errorCorrection}
              imageSettings={qrLogoUrl ? { src: qrLogoUrl, height: 18, width: 18, excavate: true } : undefined}
            />
          </div>
          <p className="text-[9px] text-gray-400 uppercase tracking-wider">Scan me</p>
        </div>
      </div>
    );
  };

  const ViewToggle = () => (
    <div className="flex justify-center">
      <div className="inline-flex border-2 border-blue-500 rounded-full overflow-hidden text-sm font-semibold">
        <button
          onClick={() => setPhoneView('preview')}
          className={`px-4 py-1.5 transition ${phoneView === 'preview' ? 'bg-blue-500 text-white' : 'text-blue-600 hover:bg-blue-50'}`}
        >
          Preview
        </button>
        <button
          onClick={() => setPhoneView('qrcode')}
          className={`px-4 py-1.5 transition ${phoneView === 'qrcode' ? 'bg-blue-500 text-white' : 'text-blue-600 hover:bg-blue-50'}`}
        >
          QR code
        </button>
      </div>
    </div>
  );

  const isCreateView = currentView === 'create';

  const MENU_OPTIONS = [
    { mode: 'digital', icon: ClipboardList, label: 'I want to create a digital menu' },
    { mode: 'pdf',     icon: FileText,      label: 'I have a PDF version of my menu' },
    { mode: 'link',    icon: Link2,         label: 'I have a link that redirects to my menu' },
  ];

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: '#EEF0F8' }}>

      {showMenuModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-7">
            <div className="relative mb-7">
              <h2 className="text-xl font-bold text-gray-900 text-center leading-snug">
                How do you want to create your<br />Menu QR Code?
              </h2>
              <button
                onClick={() => { setShowMenuModal(false); setSelectedType(null); }}
                className="absolute -top-1 -right-1 text-gray-400 hover:text-gray-600 transition"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              {MENU_OPTIONS.map(({ mode, icon: Icon, label }) => (
                <button
                  key={mode}
                  onClick={() => {
                    setConfig({ menuMode: mode });
                    setShowMenuModal(false);
                    setStep(2);
                  }}
                  className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition text-left group"
                >
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-gray-800 font-medium flex-1">{label}</span>
                  <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500 transition shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onCreateNew={goToCreate}
        onNavigate={(view) => setCurrentView(view)}
        activeView={currentView}
      />

      {step === 3 && isCreateView && (
        <div ref={qrRef} className="fixed pointer-events-none" style={{ top: -9999, left: -9999 }} aria-hidden="true">
          <QRCode
            value={displayValue}
            size={512}
            fgColor={colors.foreground}
            bgColor={colors.background}
            level={errorCorrection}
            imageSettings={qrLogoUrl ? { src: qrLogoUrl, height: 112, width: 112, excavate: true } : undefined}
          />
        </div>
      )}

      {/* ── Header ── */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

          <button onClick={goToCreate} className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center p-1.5">
              <div className="grid grid-cols-2 gap-[3px] w-full h-full">
                <div className="bg-white rounded-[2px]" />
                <div className="bg-white rounded-[2px]" />
                <div className="bg-white rounded-[2px]" />
                <div className="bg-blue-300 rounded-[2px]" />
              </div>
            </div>
            <div className="leading-tight text-left">
              <p className="text-[11px] text-gray-400 leading-none">MeoTech</p>
              <p className="font-bold text-gray-900 text-sm leading-tight">QR Code Generator</p>
            </div>
          </button>

          {isCreateView ? (
            <div className="flex items-center gap-1 sm:gap-2">
              {([1, 2, 3] as Step[]).map((n) => {
                const active = step === n;
                const done = step > n;
                const clickable = done || (n === 2 && !!selectedType) || (n === 3 && !!selectedType && isFormValid());
                return (
                  <div key={n} className="flex items-center gap-1 sm:gap-2">
                    <button
                      onClick={() => { if (clickable) { setPhoneView(n === 3 ? 'qrcode' : 'preview'); setStep(n); } }}
                      disabled={!clickable}
                      className="flex items-center gap-1.5 disabled:cursor-default"
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold transition-colors ${
                        active || done ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {done ? <Check size={14} strokeWidth={3} /> : n}
                      </div>
                      <span className={`text-sm font-medium hidden md:block ${active ? 'text-blue-600 font-semibold' : done ? 'text-blue-500' : 'text-gray-400'}`}>
                        {STEP_LABELS[n]}
                      </span>
                    </button>
                    {n < 3 && <ArrowRight size={13} className="text-gray-300 shrink-0" />}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="font-bold text-gray-900">{VIEW_LABELS[currentView]}</p>
          )}

          <div className="flex items-center gap-2 shrink-0">
            <button className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50 transition">
              <HelpCircle size={17} className="text-gray-500" />
            </button>
            <button
              onClick={() => setSidebarOpen(true)}
              className="w-9 h-9 flex items-center justify-center bg-blue-500 hover:bg-blue-600 rounded-xl transition"
            >
              <Menu size={17} className="text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Non-create views ── */}
      {!isCreateView && currentView === 'analytics' && <AnalyticsView />}
      {!isCreateView && currentView === 'my-qr-codes' && <MyQRCodesView onCreateNew={goToCreate} />}
      {!isCreateView && currentView === 'account' && <AccountView />}
      {!isCreateView && currentView === 'billing' && <BillingView />}
      {!isCreateView && currentView === 'contact' && <ContactView />}
      {!isCreateView && currentView === 'faqs' && <FaqsView />}

      {/* ── Step 1: Type selection ── */}
      {isCreateView && step === 1 && (
        <main className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex gap-10 items-start">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">1. Select a type of QR code</h1>
              <QRTypeSelector selectedType={selectedType} onSelect={handleTypeSelect} onHover={setHoveredType} />
            </div>
            <div className="shrink-0 sticky top-32 self-start">
              <PhoneMockup>
                {hoveredType ? (
                  <FormPreview type={hoveredType} config={SAMPLE_PREVIEWS[hoveredType]} colors={{ foreground: '#000000', background: '#e8f4f8' }} />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-5 p-6">
                    <div className="relative opacity-60">
                      <QRCode value="https://meotech-qr-generator.com" size={160} fgColor="#000" bgColor="#fff" level="M" />
                      <QRCorners />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow">
                          <span className="text-white text-[9px] font-bold">LOGO</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-gray-800 font-semibold text-base leading-snug">
                      {selectedType ? 'Hover over another type to preview it' : 'Select a type of QR code on the left'}
                    </p>
                  </div>
                )}
              </PhoneMockup>
            </div>
          </div>
        </main>
      )}

      {/* ── Step 2: Content ── */}
      {isCreateView && step === 2 && selectedType && selectedTypeConfig && (
        <main className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex gap-6 items-start">
            <div className="flex-1 min-w-0 max-w-2xl space-y-3">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">2. Add content to your QR code</h1>
              <FormRouter type={selectedType} config={config} onChange={setConfig} />
            </div>
            <div className="shrink-0 flex flex-col items-center gap-3 sticky top-20 self-start">
              <ViewToggle />
              <PhoneMockup>
                {phoneView === 'qrcode' ? (
                  <div className="flex flex-col items-center justify-center h-full p-6">
                    <LiveQR size={175} />
                  </div>
                ) : (
                  <FormPreview type={selectedType} config={config} colors={colors} />
                )}
              </PhoneMockup>
            </div>
          </div>
        </main>
      )}

      {/* ── Step 3: QR Design ── */}
      {isCreateView && step === 3 && selectedType && (
        <main className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex gap-6 items-start">
            <div className="flex-1 min-w-0 max-w-2xl space-y-3">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">3. Customize your QR code</h1>

              <QRCustomizer
                colors={colors}
                onColorsChange={setColors}
                errorCorrection={errorCorrection}
                onErrorCorrectionChange={setErrorCorrection}
                qrLogoUrl={qrLogoUrl}
                onQrLogoChange={setQrLogoUrl}
                basicInfo={basicInfo}
                onBasicInfoChange={setBasicInfo}
                socialLinks={socialLinks}
                onSocialLinksChange={setSocialLinks}
                customLinks={customLinks}
                onCustomLinksChange={setCustomLinks}
                dotType={dotType}
                onDotTypeChange={setDotType}
                cornerSquareType={cornerSquareType}
                onCornerSquareTypeChange={setCornerSquareType}
                cornerDotType={cornerDotType}
                onCornerDotTypeChange={setCornerDotType}
                frameStyle={frameStyle}
                onFrameStyleChange={setFrameStyle}
              />

              <div className="bg-white rounded-2xl shadow-sm px-5 py-5 space-y-3">
                <p className="font-bold text-gray-900 text-[15px]">Download QR Code</p>
                <div className="flex gap-2">
                  <button
                    onClick={handleDownloadPNG}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
                  >
                    <Download size={15} /> PNG
                  </button>
                  <button
                    onClick={handleDownloadSVG}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
                  >
                    <Download size={15} /> SVG
                  </button>
                  <button
                    onClick={handleCopy}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-semibold transition"
                  >
                    {copied ? <Check size={15} className="text-blue-500" /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <button
                  onClick={handleSaveToLibrary}
                  className="w-full flex items-center justify-center gap-2 py-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-50 rounded-xl text-sm font-semibold transition"
                >
                  {savedFeedback ? <Check size={15} /> : <BookmarkPlus size={15} />}
                  {savedFeedback ? 'Saved to Library!' : 'Save to Library'}
                </button>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-center gap-3 sticky top-24 self-start">
              <ViewToggle />
              <PhoneMockup>
                {phoneView === 'preview' ? (
                  <LandingPagePreview />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-6 gap-3">
                    <StyledQR
                      options={{
                        value: displayValue,
                        size: 170,
                        foreground: colors.foreground,
                        background: colors.background,
                        dotType,
                        cornerSquareType,
                        cornerDotType,
                        frameStyle,
                        logoUrl: qrLogoUrl,
                      }}
                    />
                    {basicInfo.title && (
                      <p className="text-center text-gray-700 text-sm font-semibold px-2">{basicInfo.title}</p>
                    )}
                  </div>
                )}
              </PhoneMockup>
            </div>
          </div>
        </main>
      )}

      {/* ── Sticky footer (create flow steps 2 & 3) ── */}
      {isCreateView && step > 1 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => { setPhoneView('preview'); setStep((step - 1) as Step); }}
              className="flex items-center gap-2 px-6 py-3 border-2 border-blue-500 text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-50 transition"
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step === 2 ? (
              <button
                onClick={() => { if (isFormValid()) { setPhoneView('qrcode'); setStep(3); } }}
                disabled={!isFormValid()}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold transition ${
                  isFormValid()
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleDownloadPNG}
                className="flex items-center gap-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
              >
                <Download size={16} /> Download PNG
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
