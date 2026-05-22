import { Globe, FileText } from 'lucide-react';
import { QRType, QRConfiguration } from '../../types';
import { WebsiteForm } from './WebsiteForm';
import { WiFiForm } from './WiFiForm';
import { VCardForm } from './VCardForm';
import { FileForm } from './FileForm';
import { MP3Form } from './MP3Form';
import { SocialForm } from './SocialForm';
import { WhatsAppForm } from './WhatsAppForm';
import { AppsForm } from './AppsForm';
import { LinksForm } from './LinksForm';
import { CouponForm } from './CouponForm';
import { BusinessForm } from './BusinessForm';
import { MenuForm } from './MenuForm';
import { ImagesForm } from './ImagesForm';
import { VideoForm } from './VideoForm';

interface FormRouterProps {
  type: QRType;
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

export const FormRouter = ({ type, config, onChange }: FormRouterProps) => {
  switch (type) {
    case 'website':
      return <WebsiteForm config={config} onChange={onChange} />;
    case 'wifi':
      return <WiFiForm config={config} onChange={onChange} />;
    case 'vcard':
      return <VCardForm config={config} onChange={onChange} />;
    case 'pdf':
      return <FileForm config={config} onChange={onChange} type={type} />;
    case 'mp3':
      return <MP3Form config={config} onChange={onChange} />;
    case 'video':
      return <VideoForm config={config} onChange={onChange} />;
    case 'whatsapp':
      return <WhatsAppForm config={config} onChange={onChange} />;
    case 'facebook':
    case 'instagram':
    case 'social':
      return <SocialForm config={config} onChange={onChange} type={type} />;
    case 'apps':
      return <AppsForm config={config} onChange={onChange} />;
    case 'links':
      return <LinksForm config={config} onChange={onChange} />;
    case 'coupon':
      return <CouponForm config={config} onChange={onChange} />;
    case 'business':
      return <BusinessForm config={config} onChange={onChange} />;
    case 'menu':
      if (config.menuMode === 'pdf') {
        return (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl px-5 py-3.5 shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0">
                <FileText size={16} className="text-cyan-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">PDF Menu</p>
                <p className="text-xs text-gray-400">Menu type selected</p>
              </div>
              <button onClick={() => onChange({ ...config, menuMode: undefined })} className="text-xs text-blue-500 hover:text-blue-700 font-semibold transition">Change</button>
            </div>
            <FileForm config={config} onChange={onChange} type="pdf" />
          </div>
        );
      }
      if (config.menuMode === 'link') {
        return (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl px-5 py-3.5 shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                <Globe size={16} className="text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">Link Menu</p>
                <p className="text-xs text-gray-400">Menu type selected</p>
              </div>
              <button onClick={() => onChange({ ...config, menuMode: undefined })} className="text-xs text-blue-500 hover:text-blue-700 font-semibold transition">Change</button>
            </div>
            <WebsiteForm config={config} onChange={onChange} />
          </div>
        );
      }
      return <MenuForm config={config} onChange={onChange} />;
    case 'images':
      return <ImagesForm config={config} onChange={onChange} />;
    default:
      return null;
  }
};
