import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqSection {
  category: string;
  items: FaqItem[];
}

const FAQS: FaqSection[] = [
  {
    category: 'General',
    items: [
      { q: 'What is a QR code?', a: 'A QR code (Quick Response code) is a two-dimensional barcode that can be scanned by a smartphone camera to open URLs, connect to WiFi, share contact info, and more.' },
      { q: 'Are the QR codes free?', a: 'Yes! All static QR codes are completely free to create, download, and use forever with no expiry date.' },
      { q: 'Do my QR codes expire?', a: 'Static QR codes never expire. They will always redirect to the content you set when creating them.' },
    ],
  },
  {
    category: 'Features',
    items: [
      { q: 'What types of QR codes can I create?', a: 'You can create QR codes for websites, WiFi networks, vCards, PDF files, images, videos, social media profiles, restaurant menus, coupons, app links, and more.' },
      { q: 'Can I customize the design of my QR code?', a: 'Yes! You can change the colors, dot style, corner shape, add a logo, and choose a frame style to match your brand.' },
      { q: 'What file formats can I download?', a: 'You can download your QR code as PNG (for printing) or SVG (for scalable vector graphics). SVG files can be scaled to any size without quality loss.' },
    ],
  },
  {
    category: 'Technical',
    items: [
      { q: 'How do I scan a QR code?', a: 'Open your smartphone camera app and point it at the QR code. A notification or link will appear — tap it to open the content.' },
      { q: 'What is error correction?', a: 'Error correction allows a QR code to be scanned even if part of it is damaged or obscured. Higher levels (H) allow more damage but make the code denser.' },
      { q: 'What size should I print my QR code?', a: 'For reliable scanning, print QR codes at a minimum of 2×2 cm (0.8×0.8 inch). Larger is always better, especially for busy or styled designs.' },
    ],
  },
  {
    category: 'Account & Billing',
    items: [
      { q: 'Do I need an account to use MeoTech QR Code Generator?', a: 'No! You can create and download QR codes without creating an account. Your QR codes are saved locally on your device.' },
      { q: 'What does the Pro plan include?', a: 'Pro includes dynamic QR codes (editable after creation), scan analytics, custom domain support, logo upload, and priority support.' },
      { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel your subscription at any time. You will keep Pro access until the end of your current billing period.' },
    ],
  },
];

export const FaqsView = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 space-y-8">
      <div className="flex items-center gap-3">
        <HelpCircle size={22} className="text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-900">FAQs</h1>
      </div>

      {FAQS.map(section => (
        <div key={section.category} className="space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">{section.category}</p>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden divide-y divide-gray-50">
            {section.items.map(item => {
              const id = `${section.category}::${item.q}`;
              const isOpen = openId === id;
              return (
                <div key={id}>
                  <button
                    onClick={() => setOpenId(isOpen ? null : id)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
                  >
                    <span className="text-sm font-semibold text-gray-800 pr-4">{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
