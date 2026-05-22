import { useState } from 'react';
import { ChevronRight, MessageCircle, QrCode, Folder } from 'lucide-react';
import { QRConfiguration } from '../../types';

interface WhatsAppFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm';

const SECTIONS = [
  { id: 'whatsapp', Icon: MessageCircle, title: 'WhatsApp Information', subtitle: 'Enter the phone number and default message.', required: true  },
  { id: 'name',     Icon: QrCode,        title: 'Name of the QR Code',  subtitle: 'Give a name to your QR code.',              required: false },
  { id: 'folder',   Icon: Folder,        title: 'Folder',               subtitle: 'Organise your QR code into a folder.',      required: false },
] as const;

export const WhatsAppForm = ({ config, onChange }: WhatsAppFormProps) => {
  const [expanded, setExpanded] = useState<string>('whatsapp');
  const toggle = (id: string) => setExpanded(prev => prev === id ? '' : id);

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
              {id === 'whatsapp' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={config.phone || ''}
                      onChange={e => onChange({ ...config, phone: e.target.value })}
                      className={inputClass}
                    />
                    <p className="text-xs text-gray-400 mt-1">Include country code (e.g. +1 for US).</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pre-filled Message</label>
                    <textarea
                      placeholder="Hello! I'd like to get in touch…"
                      value={config.whatsappMessage || ''}
                      onChange={e => onChange({ ...config, whatsappMessage: e.target.value })}
                      rows={3}
                      className={`${inputClass} resize-none`}
                    />
                    <p className="text-xs text-gray-400 mt-1">This message will be pre-filled when the user opens WhatsApp.</p>
                  </div>
                </>
              )}

              {id === 'name' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">QR Code Name</label>
                  <input type="text" placeholder="e.g. My WhatsApp QR" value={config.qrName || ''} onChange={e => onChange({ ...config, qrName: e.target.value })} className={inputClass} />
                </div>
              )}

              {id === 'folder' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Folder Name</label>
                  <input type="text" placeholder="e.g. Customer Support" value={config.folderName || ''} onChange={e => onChange({ ...config, folderName: e.target.value })} className={inputClass} />
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
