export type QRType =
  | 'website'
  | 'pdf'
  | 'images'
  | 'video'
  | 'wifi'
  | 'menu'
  | 'business'
  | 'vcard'
  | 'mp3'
  | 'apps'
  | 'links'
  | 'coupon'
  | 'facebook'
  | 'instagram'
  | 'social'
  | 'whatsapp';

export interface QRTypeConfig {
  id: QRType;
  name: string;
  description: string;
  category: string;
  icon: string;
}

export interface QRConfiguration {
  [key: string]: any;
}

export interface BasicInfo {
  title: string;
  subtitle: string;
  description: string;
  profileImageUrl: string;
  bgColor: string;
  textColor: string;
  buttonColor: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface CustomLink {
  id: string;
  title: string;
  url: string;
}

export interface SavedQRCode {
  id: string;
  type: QRType;
  name: string;
  value: string;
  colors: { foreground: string; background: string };
  createdAt: string;
  scanCount: number;
}

export type ViewId = 'create' | 'analytics' | 'my-qr-codes' | 'account' | 'billing' | 'contact' | 'faqs';

