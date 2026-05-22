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
      return <MenuForm config={config} onChange={onChange} />;
    case 'images':
      return <ImagesForm config={config} onChange={onChange} />;
    default:
      return null;
  }
};
