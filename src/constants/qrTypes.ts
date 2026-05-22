import { QRTypeConfig } from '../types';

export const QR_TYPES: QRTypeConfig[] = [
  { id: 'website',   name: 'Website',       description: 'Link to any website URL',      category: 'Web',          icon: 'Globe' },
  { id: 'pdf',       name: 'PDF',           description: 'Show a PDF',                   category: 'Files',        icon: 'FileText' },
  { id: 'links',     name: 'List of Links', description: 'Share multiple links',          category: 'Web',          icon: 'Link2' },
  { id: 'vcard',     name: 'vCard',         description: 'Share a digital business card', category: 'Contact',      icon: 'Contact' },
  { id: 'business',  name: 'Business',      description: 'Share information about your business', category: 'Business', icon: 'Briefcase' },
  { id: 'video',     name: 'Video',         description: 'Show a video',                 category: 'Media',        icon: 'Video' },
  { id: 'images',    name: 'Images',        description: 'Share multiple images',         category: 'Files',        icon: 'Images' },
  { id: 'facebook',  name: 'Facebook',      description: 'Share your Facebook page',     category: 'Social',       icon: 'Facebook' },
  { id: 'instagram', name: 'Instagram',     description: 'Share your Instagram',         category: 'Social',       icon: 'Instagram' },
  { id: 'social',    name: 'Social Media',  description: 'Share your social channels',   category: 'Social',       icon: 'Share2' },
  { id: 'whatsapp',  name: 'WhatsApp',      description: 'Get WhatsApp messages',        category: 'Social',       icon: 'MessageCircle' },
  { id: 'mp3',       name: 'MP3',           description: 'Share an audio file',          category: 'Media',        icon: 'Music' },
  { id: 'menu',      name: 'Menu',          description: 'Create a restaurant menu',     category: 'Business',     icon: 'UtensilsCrossed' },
  { id: 'apps',      name: 'Apps',          description: 'Redirect to an app store',     category: 'Apps',         icon: 'AppWindow' },
  { id: 'coupon',    name: 'Coupon',        description: 'Share a coupon',               category: 'Marketing',    icon: 'Ticket' },
  { id: 'wifi',      name: 'WiFi',          description: 'Connect to a Wi-Fi network',  category: 'Connectivity', icon: 'Wifi' },
];

export const QR_CATEGORIES = ['Web', 'Files', 'Media', 'Connectivity', 'Business', 'Contact', 'Apps', 'Marketing', 'Social'];
