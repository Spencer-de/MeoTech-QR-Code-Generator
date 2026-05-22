import { QRConfiguration } from '../types';

export const generateQRValue = (type: string, config: QRConfiguration): string => {
  switch (type) {
    case 'website':
      return config.url || '';

    case 'wifi':
      return `WIFI:T:${config.securityType};S:${config.networkName};P:${config.password};;`;

    case 'vcard':
      return generateVCardString(config);

    case 'whatsapp':
      return `https://wa.me/${String(config.phone || '').replace(/\D/g, '')}`;

    case 'facebook':
    case 'instagram':
    case 'social':
      return config.profileUrl || '';

    case 'pdf':
      return config.fileUrl || '';

    case 'video':
      return config.videoUrl || '';

    case 'mp3':
      return config.audioUrl || '';

    case 'images': {
      const urls: string[] = config.imageUrls || [];
      return urls[0] || '';
    }

    case 'apps':
      return config.iosUrl || config.androidUrl || '';

    case 'links': {
      const links: { title: string; url: string }[] = config.links || [];
      if (links.length === 1) return links[0].url || '';
      return links
        .filter((l) => l.url)
        .map((l) => (l.title ? `${l.title}\n${l.url}` : l.url))
        .join('\n\n');
    }

    case 'coupon': {
      const parts: string[] = [];
      if (config.title) parts.push(`COUPON: ${config.title}`);
      if (config.discount) parts.push(`DISCOUNT: ${config.discount}`);
      if (config.couponCode) parts.push(`CODE: ${config.couponCode}`);
      if (config.expiryDate) parts.push(`EXPIRES: ${config.expiryDate}`);
      if (config.terms) parts.push(`TERMS: ${config.terms}`);
      return parts.join('\n');
    }

    case 'menu': {
      if (config.menuMode === 'pdf') return config.pdfUrl || '';
      if (config.menuMode === 'link') return config.menuUrl || '';
      const items: { name: string; price: string; description: string }[] = config.items || [];
      const header = config.restaurantName ? `${config.restaurantName}\n` : '';
      const body = items
        .filter((item) => item.name)
        .map((item) => {
          const price = item.price ? ` - ${item.price}` : '';
          const desc = item.description ? ` (${item.description})` : '';
          return `${item.name}${price}${desc}`;
        })
        .join('\n');
      return header + body;
    }

    case 'business':
      return config.businessUrl || '';

    default:
      return '';
  }
};

const generateVCardString = (config: QRConfiguration): string => {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${config.fullName || ''}`,
    `ORG:${config.company || ''}`,
    `TITLE:${config.title || ''}`,
    `TEL:${config.phone || ''}`,
    `EMAIL:${config.email || ''}`,
    `URL:${config.website || ''}`,
    `ADR:;;${config.address || ''};;;`,
  ];
  lines.push('END:VCARD');
  return lines.join('\n');
};
